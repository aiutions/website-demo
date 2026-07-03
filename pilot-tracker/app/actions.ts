"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { authToken, isValidToken } from "@/lib/auth";
import {
  AUTH_COOKIE,
  REP_COOKIE,
  NEXT_STATUS,
  STATUSES,
  REPS,
  isRetail,
  type Status,
} from "@/lib/constants";

async function requireAuth() {
  const store = await cookies();
  if (!(await isValidToken(store.get(AUTH_COOKIE)?.value))) {
    redirect("/login");
  }
}

function refresh() {
  revalidatePath("/", "layout");
}

async function log(doorId: number | null, account: string | null, action: string, detail?: string) {
  await prisma.activity.create({ data: { doorId, account, action, detail } });
}

// ---------- auth ----------

export async function login(_prev: { error?: string } | undefined, formData: FormData) {
  const password = String(formData.get("password") ?? "");
  if (!process.env.APP_PASSWORD || password !== process.env.APP_PASSWORD) {
    return { error: "Wrong password. Try again." };
  }
  const store = await cookies();
  store.set(AUTH_COOKIE, await authToken(), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 90, // the 60-day pilot plus slack
  });
  redirect("/dashboard");
}

export async function logout() {
  const store = await cookies();
  store.delete(AUTH_COOKIE);
  redirect("/login");
}

export async function setRep(formData: FormData) {
  await requireAuth();
  const rep = String(formData.get("rep") ?? "");
  const store = await cookies();
  if (rep && (REPS as readonly string[]).includes(rep)) {
    store.set(REP_COOKIE, rep, { path: "/", maxAge: 60 * 60 * 24 * 90 });
  } else {
    store.delete(REP_COOKIE);
  }
  refresh();
}

// ---------- door status ----------

export async function advanceStatus(doorId: number) {
  await requireAuth();
  const door = await prisma.door.findUniqueOrThrow({ where: { id: doorId } });
  const next = NEXT_STATUS[door.status as Status];
  if (!next) return; // Delivered / Declined have no forward step

  const now = new Date();
  await prisma.door.update({
    where: { id: doorId },
    data: {
      status: next,
      datePitched: next === "Pitched" && !door.datePitched ? now : door.datePitched,
      dateDelivered: next === "Delivered" && !door.dateDelivered ? now : door.dateDelivered,
    },
  });
  await log(doorId, door.account, "Status", `${door.status} → ${next}`);
  refresh();
}

export async function declineDoor(doorId: number) {
  await requireAuth();
  const door = await prisma.door.findUniqueOrThrow({ where: { id: doorId } });
  if (door.status !== "Pitched" && door.status !== "Accepted") return;
  await prisma.door.update({ where: { id: doorId }, data: { status: "Declined" } });
  await log(doorId, door.account, "Status", `${door.status} → Declined`);
  refresh();
}

// The only way to move a status backward. Always logged as a correction.
export async function correctStatus(doorId: number, formData: FormData) {
  await requireAuth();
  const status = String(formData.get("status") ?? "");
  if (!(STATUSES as readonly string[]).includes(status)) return;
  const door = await prisma.door.findUniqueOrThrow({ where: { id: doorId } });
  if (door.status === status) return;
  await prisma.door.update({ where: { id: doorId }, data: { status } });
  await log(doorId, door.account, "Correction", `${door.status} → ${status} (manual correction)`);
  refresh();
}

export async function updateDoorDetails(doorId: number, formData: FormData) {
  await requireAuth();
  const door = await prisma.door.findUniqueOrThrow({ where: { id: doorId } });

  const datePitchedRaw = String(formData.get("datePitched") ?? "");
  const dateDeliveredRaw = String(formData.get("dateDelivered") ?? "");
  const notes = String(formData.get("notes") ?? "").trim();

  await prisma.door.update({
    where: { id: doorId },
    data: {
      datePitched: datePitchedRaw ? new Date(datePitchedRaw) : null,
      dateDelivered: dateDeliveredRaw ? new Date(dateDeliveredRaw) : null,
      notes: notes || null,
    },
  });
  await log(doorId, door.account, "Details", "Updated dates / notes");
  refresh();
}

// ---------- sell-through (retail only) ----------

export async function logSellThrough(doorId: number, formData: FormData) {
  await requireAuth();
  const door = await prisma.door.findUniqueOrThrow({ where: { id: doorId } });
  if (!isRetail(door.tier)) return;

  const weekNumber = Number(formData.get("weekNumber"));
  const cumulativePercent = Number(formData.get("cumulativePercent"));
  if (!Number.isInteger(weekNumber) || weekNumber < 1 || weekNumber > 8) return;
  if (!Number.isFinite(cumulativePercent) || cumulativePercent < 0 || cumulativePercent > 100) return;

  await prisma.sellThroughEntry.upsert({
    where: { doorId_weekNumber: { doorId, weekNumber } },
    create: { doorId, weekNumber, cumulativePercent },
    update: { cumulativePercent },
  });
  await log(doorId, door.account, "Sell-through", `Week ${weekNumber}: ${cumulativePercent}%`);
  refresh();
}

// ---------- outcome (HoReCa day-14 / retail day-60) ----------

export async function saveOutcome(doorId: number, formData: FormData) {
  await requireAuth();
  const door = await prisma.door.findUniqueOrThrow({ where: { id: doorId } });

  const returnsAED = Math.max(0, Number(formData.get("returnsAED")) || 0);
  const specClaims = String(formData.get("specClaims") ?? "").trim() || null;
  const notes = String(formData.get("notes") ?? "").trim() || null;

  let converted = String(formData.get("converted") ?? "");
  // "Converted" is only meaningful once the bundle is actually in the door.
  if (door.status !== "Delivered") converted = "";
  const convertedValue = converted === "Yes" || converted === "No" ? converted : null;

  const standingRaw = Number(formData.get("standingOrderAEDPerWeek"));
  const standingOrderAEDPerWeek =
    convertedValue === "Yes" && Number.isFinite(standingRaw) && standingRaw > 0
      ? standingRaw
      : null;

  const dateConvertedRaw = String(formData.get("dateConverted") ?? "");
  const dateConverted =
    convertedValue === "Yes" && dateConvertedRaw ? new Date(dateConvertedRaw) : null;

  await prisma.outcome.upsert({
    where: { doorId },
    create: { doorId, returnsAED, specClaims, converted: convertedValue, standingOrderAEDPerWeek, dateConverted, notes },
    update: { returnsAED, specClaims, converted: convertedValue, standingOrderAEDPerWeek, dateConverted, notes },
  });
  await log(
    doorId,
    door.account,
    "Outcome",
    `Returns AED ${returnsAED}${convertedValue ? `, converted: ${convertedValue}` : ""}`,
  );
  refresh();
}

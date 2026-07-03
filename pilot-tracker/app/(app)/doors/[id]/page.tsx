import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import {
  correctStatus,
  logSellThrough,
  saveOutcome,
  updateDoorDetails,
} from "@/app/actions";
import { STATUSES, fmtAED, fmtDate, isRetail } from "@/lib/constants";
import { StatusBadge } from "@/components/StatusBadge";
import { AdvanceButton } from "@/components/AdvanceButton";
import { DeclineButton } from "@/components/DeclineButton";
import { SubmitButton } from "@/components/SubmitButton";

export const dynamic = "force-dynamic";

function toDateInput(d: Date | null) {
  if (!d) return "";
  return new Date(d).toISOString().slice(0, 10);
}

const inputCls =
  "w-full rounded-xl border-2 border-tint bg-tint px-3 py-3 text-base outline-none focus:border-plum";
const labelCls = "mb-1 block text-xs font-bold uppercase tracking-wide text-plum-soft";

export default async function DoorDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const doorId = Number(id);
  if (!Number.isInteger(doorId)) notFound();

  const door = await prisma.door.findUnique({
    where: { id: doorId },
    include: {
      sellThrough: { orderBy: { weekNumber: "asc" } },
      outcome: true,
    },
  });
  if (!door) notFound();

  const retail = isRetail(door.tier);
  const canDecline = door.status === "Pitched" || door.status === "Accepted";
  const outcomeLabel = retail ? "Day-60 outcome" : "Day-14 outcome";
  const nextWeek =
    door.sellThrough.length > 0
      ? Math.min(8, door.sellThrough[door.sellThrough.length - 1].weekNumber + 1)
      : 1;

  return (
    <div className="space-y-4">
      <Link href="/doors" className="inline-block text-sm font-bold text-plum">
        ← All doors
      </Link>

      {/* Header card */}
      <section className="rounded-2xl bg-white p-4 shadow-sm">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h1 className="text-lg font-black leading-tight text-plum">{door.account}</h1>
            <p className="mt-1 text-xs text-[#6b5563]">
              {door.tier} · {door.area} · {door.rep}
            </p>
          </div>
          <StatusBadge status={door.status} />
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2 text-center">
          <div className="rounded-xl bg-tint p-2">
            <p className="text-[10px] font-bold uppercase text-plum-soft">Bundle</p>
            <p className="text-sm font-black text-accent">{fmtAED(door.bundleValueAED)}</p>
          </div>
          <div className="rounded-xl bg-tint p-2">
            <p className="text-[10px] font-bold uppercase text-plum-soft">Pitched</p>
            <p className="text-sm font-bold text-plum">{fmtDate(door.datePitched)}</p>
          </div>
          <div className="rounded-xl bg-tint p-2">
            <p className="text-[10px] font-bold uppercase text-plum-soft">Delivered</p>
            <p className="text-sm font-bold text-plum">{fmtDate(door.dateDelivered)}</p>
          </div>
        </div>
      </section>

      {/* Status actions */}
      <section className="space-y-2 rounded-2xl bg-white p-4 shadow-sm">
        <h2 className="text-sm font-black uppercase tracking-wide text-plum">Status</h2>
        <AdvanceButton doorId={door.id} status={door.status} size="lg" />
        {canDecline && <DeclineButton doorId={door.id} account={door.account} />}
        {door.status === "Delivered" && (
          <p className="rounded-xl bg-tint px-3 py-2 text-sm font-semibold text-plum">
            ✓ Bundle delivered — log sell-through and the {outcomeLabel.toLowerCase()} below.
          </p>
        )}
        {door.status === "Declined" && (
          <p className="rounded-xl bg-tint px-3 py-2 text-sm font-semibold text-[#5d5662]">
            This door declined the pilot.
          </p>
        )}

        <details className="pt-1">
          <summary className="cursor-pointer text-xs font-bold text-[#8d8590]">
            Correct status (moves backward allowed)
          </summary>
          <form action={correctStatus.bind(null, door.id)} className="mt-2 flex gap-2">
            <select name="status" defaultValue={door.status} className={inputCls}>
              {STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
            <button
              type="submit"
              className="whitespace-nowrap rounded-xl border-2 border-accent px-4 py-3 text-sm font-bold text-accent active:bg-accent active:text-white"
            >
              Apply
            </button>
          </form>
          <p className="mt-1 text-[11px] text-[#8d8590]">
            Corrections are logged in the activity feed.
          </p>
        </details>
      </section>

      {/* Dates & notes */}
      <section className="rounded-2xl bg-white p-4 shadow-sm">
        <h2 className="mb-3 text-sm font-black uppercase tracking-wide text-plum">
          Dates &amp; notes
        </h2>
        <form action={updateDoorDetails.bind(null, door.id)} className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelCls} htmlFor="datePitched">
                Date pitched
              </label>
              <input
                id="datePitched"
                type="date"
                name="datePitched"
                defaultValue={toDateInput(door.datePitched)}
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls} htmlFor="dateDelivered">
                Date delivered
              </label>
              <input
                id="dateDelivered"
                type="date"
                name="dateDelivered"
                defaultValue={toDateInput(door.dateDelivered)}
                className={inputCls}
              />
            </div>
          </div>
          <div>
            <label className={labelCls} htmlFor="notes">
              Notes
            </label>
            <textarea
              id="notes"
              name="notes"
              rows={3}
              defaultValue={door.notes ?? ""}
              placeholder="Buyer feedback, shelf placement, next visit…"
              className={inputCls}
            />
          </div>
          <SubmitButton>Save details</SubmitButton>
        </form>
      </section>

      {/* Sell-through — retail only */}
      {retail && (
        <section className="rounded-2xl bg-white p-4 shadow-sm">
          <h2 className="mb-3 text-sm font-black uppercase tracking-wide text-plum">
            Weekly sell-through
          </h2>
          <div className="mb-3 grid grid-cols-4 gap-2">
            {Array.from({ length: 8 }, (_, i) => i + 1).map((w) => {
              const entry = door.sellThrough.find((e) => e.weekNumber === w);
              return (
                <div
                  key={w}
                  className={`rounded-xl p-2 text-center ${
                    entry ? "bg-plum text-white" : "bg-tint text-[#8d8590]"
                  }`}
                >
                  <p className="text-[10px] font-bold uppercase opacity-80">W{w}</p>
                  <p className="text-sm font-black">
                    {entry ? `${entry.cumulativePercent}%` : "—"}
                  </p>
                </div>
              );
            })}
          </div>
          <form action={logSellThrough.bind(null, door.id)} className="flex items-end gap-2">
            <div className="w-24">
              <label className={labelCls} htmlFor="weekNumber">
                Week
              </label>
              <select id="weekNumber" name="weekNumber" defaultValue={nextWeek} className={inputCls}>
                {Array.from({ length: 8 }, (_, i) => i + 1).map((w) => (
                  <option key={w} value={w}>
                    {w}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex-1">
              <label className={labelCls} htmlFor="cumulativePercent">
                Cumulative %
              </label>
              <input
                id="cumulativePercent"
                type="number"
                name="cumulativePercent"
                min={0}
                max={100}
                step={1}
                required
                inputMode="decimal"
                placeholder="e.g. 45"
                className={inputCls}
              />
            </div>
            <button
              type="submit"
              className="whitespace-nowrap rounded-xl bg-plum px-4 py-3 text-sm font-bold text-white active:bg-plum-dark"
            >
              Log
            </button>
          </form>
          <p className="mt-2 text-[11px] text-[#8d8590]">
            Cumulative % of the bundle sold. Re-logging a week overwrites it.
          </p>
        </section>
      )}

      {/* Outcome */}
      <section className="rounded-2xl bg-white p-4 shadow-sm">
        <h2 className="mb-3 text-sm font-black uppercase tracking-wide text-plum">
          {outcomeLabel}
        </h2>
        <form action={saveOutcome.bind(null, door.id)} className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelCls} htmlFor="returnsAED">
                Returns (AED)
              </label>
              <input
                id="returnsAED"
                type="number"
                name="returnsAED"
                min={0}
                step="0.01"
                inputMode="decimal"
                defaultValue={door.outcome?.returnsAED ?? 0}
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls} htmlFor="specClaims">
                Spec claims
              </label>
              <input
                id="specClaims"
                type="text"
                name="specClaims"
                defaultValue={door.outcome?.specClaims ?? ""}
                placeholder="e.g. 2 damaged packs"
                className={inputCls}
              />
            </div>
          </div>

          <div>
            <label className={labelCls}>Converted to standing order?</label>
            {door.status !== "Delivered" && (
              <p className="mb-2 rounded-lg bg-tint px-3 py-2 text-xs font-semibold text-[#6b5563]">
                Enabled once the door reaches <b>Delivered</b>.
              </p>
            )}
            <div className="grid grid-cols-3 gap-2">
              {[
                { v: "", label: "Undecided" },
                { v: "Yes", label: "Yes" },
                { v: "No", label: "No" },
              ].map((opt) => (
                <label
                  key={opt.v}
                  className={`flex items-center justify-center gap-2 rounded-xl border-2 border-tint bg-tint px-2 py-3 text-sm font-bold has-checked:border-plum has-checked:bg-plum has-checked:text-white ${
                    door.status !== "Delivered" ? "opacity-50" : ""
                  }`}
                >
                  <input
                    type="radio"
                    name="converted"
                    value={opt.v}
                    defaultChecked={(door.outcome?.converted ?? "") === opt.v}
                    disabled={door.status !== "Delivered"}
                    className="sr-only"
                  />
                  {opt.label}
                </label>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelCls} htmlFor="standingOrderAEDPerWeek">
                Standing order (AED/wk)
              </label>
              <input
                id="standingOrderAEDPerWeek"
                type="number"
                name="standingOrderAEDPerWeek"
                min={0}
                step="0.01"
                inputMode="decimal"
                defaultValue={door.outcome?.standingOrderAEDPerWeek ?? ""}
                disabled={door.status !== "Delivered"}
                className={`${inputCls} disabled:opacity-50`}
              />
            </div>
            <div>
              <label className={labelCls} htmlFor="dateConverted">
                Date converted
              </label>
              <input
                id="dateConverted"
                type="date"
                name="dateConverted"
                defaultValue={toDateInput(door.outcome?.dateConverted ?? null)}
                disabled={door.status !== "Delivered"}
                className={`${inputCls} disabled:opacity-50`}
              />
            </div>
          </div>

          <div>
            <label className={labelCls} htmlFor="outcomeNotes">
              Outcome notes
            </label>
            <textarea
              id="outcomeNotes"
              name="notes"
              rows={2}
              defaultValue={door.outcome?.notes ?? ""}
              className={inputCls}
            />
          </div>

          <SubmitButton>Save {outcomeLabel.toLowerCase()}</SubmitButton>
        </form>
      </section>
    </div>
  );
}

export const TIERS = ["Hypermarket", "Supermarket", "HoReCa"] as const;
export type Tier = (typeof TIERS)[number];

export const STATUSES = [
  "Not Pitched",
  "Pitched",
  "Accepted",
  "Delivered",
  "Declined",
] as const;
export type Status = (typeof STATUSES)[number];

export const REPS = [
  "Sehl",
  "Siddiq Sirj",
  "Vishnuram K M",
  "Mohamed Aslam",
  "Shabab",
] as const;

// Forward-only pipeline. Declined is a terminal branch reached via an
// explicit decline action, never via the advance button.
export const NEXT_STATUS: Partial<Record<Status, Status>> = {
  "Not Pitched": "Pitched",
  Pitched: "Accepted",
  Accepted: "Delivered",
};

export const STATUS_RANK: Record<Status, number> = {
  "Not Pitched": 0,
  Pitched: 1,
  Accepted: 2,
  Delivered: 3,
  Declined: 1, // sits alongside Pitched: moving Declined -> anything is a correction
};

export function isRetail(tier: string) {
  return tier === "Hypermarket" || tier === "Supermarket";
}

export const AUTH_COOKIE = "bg_auth";
export const REP_COOKIE = "bg_rep";

export function fmtAED(n: number) {
  return `AED ${Math.round(n).toLocaleString("en-US")}`;
}

export function fmtDate(d: Date | string | null | undefined) {
  if (!d) return "—";
  return new Date(d).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Dubai",
  });
}

export function fmtDateTime(d: Date | string) {
  return new Date(d).toLocaleString("en-GB", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Dubai",
  });
}

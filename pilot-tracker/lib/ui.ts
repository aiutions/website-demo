import type { Status } from "./constants";

// Fixed hex per status so server-rendered bars and badges always agree.
export const STATUS_COLOR: Record<Status, string> = {
  "Not Pitched": "#d8ccd3",
  Pitched: "#efa47e",
  Accepted: "#de5729",
  Delivered: "#631244",
  Declined: "#8d8590",
};

export const STATUS_BADGE_CLASS: Record<Status, string> = {
  "Not Pitched": "bg-[#eee6eb] text-[#6b5563]",
  Pitched: "bg-[#fbe4d8] text-[#a03d16]",
  Accepted: "bg-accent text-white",
  Delivered: "bg-plum text-white",
  Declined: "bg-[#e4e1e6] text-[#5d5662] line-through",
};

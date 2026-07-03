"use client";

import { useTransition } from "react";
import { advanceStatus } from "@/app/actions";
import { NEXT_STATUS, type Status } from "@/lib/constants";

export function AdvanceButton({
  doorId,
  status,
  size = "md",
}: {
  doorId: number;
  status: string;
  size?: "md" | "lg";
}) {
  const [pending, startTransition] = useTransition();
  const next = NEXT_STATUS[status as Status];
  if (!next) return null;

  const sizing =
    size === "lg" ? "w-full py-4 text-lg" : "px-4 py-3 text-sm";

  return (
    <button
      type="button"
      disabled={pending}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        startTransition(() => advanceStatus(doorId));
      }}
      className={`rounded-xl bg-accent font-bold text-white shadow-sm active:bg-accent-dark disabled:opacity-60 ${sizing}`}
    >
      {pending ? "Saving…" : `Mark ${next}`}
    </button>
  );
}

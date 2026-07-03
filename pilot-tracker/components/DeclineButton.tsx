"use client";

import { useTransition } from "react";
import { declineDoor } from "@/app/actions";

export function DeclineButton({ doorId, account }: { doorId: number; account: string }) {
  const [pending, startTransition] = useTransition();
  return (
    <button
      type="button"
      disabled={pending}
      onClick={() => {
        if (window.confirm(`Mark ${account} as Declined?`)) {
          startTransition(() => declineDoor(doorId));
        }
      }}
      className="w-full rounded-xl border-2 border-[#c9c2cc] py-4 text-lg font-bold text-[#5d5662] active:bg-tint disabled:opacity-60"
    >
      {pending ? "Saving…" : "Mark Declined"}
    </button>
  );
}

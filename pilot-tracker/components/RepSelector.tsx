"use client";

import { useRef, useTransition } from "react";
import { setRep } from "@/app/actions";
import { REPS } from "@/lib/constants";

export function RepSelector({ current }: { current: string | null }) {
  const formRef = useRef<HTMLFormElement>(null);
  const [pending, startTransition] = useTransition();

  return (
    <form ref={formRef} action={setRep} className="flex items-center">
      <select
        name="rep"
        value={current ?? ""}
        disabled={pending}
        onChange={() =>
          startTransition(() => {
            formRef.current?.requestSubmit();
          })
        }
        className="max-w-[46vw] rounded-xl border-2 border-white/30 bg-white/10 px-3 py-2.5 text-sm font-semibold text-white outline-none focus:border-white [&>option]:text-plum"
        aria-label="Rep mode"
      >
        <option value="">All reps</option>
        {REPS.map((r) => (
          <option key={r} value={r}>
            {r}
          </option>
        ))}
      </select>
    </form>
  );
}

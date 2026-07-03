"use client";

import { useFormStatus } from "react-dom";

export function SubmitButton({
  children,
  variant = "primary",
}: {
  children: React.ReactNode;
  variant?: "primary" | "outline";
}) {
  const { pending } = useFormStatus();
  const cls =
    variant === "primary"
      ? "bg-plum text-white active:bg-plum-dark"
      : "border-2 border-plum text-plum active:bg-tint";
  return (
    <button
      type="submit"
      disabled={pending}
      className={`w-full rounded-xl py-3.5 text-base font-bold disabled:opacity-60 ${cls}`}
    >
      {pending ? "Saving…" : children}
    </button>
  );
}

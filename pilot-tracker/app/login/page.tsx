"use client";

import { useActionState } from "react";
import { login } from "@/app/actions";
import { Logo } from "@/components/Logo";

export default function LoginPage() {
  const [state, action, pending] = useActionState(login, undefined);

  return (
    <main className="flex min-h-dvh flex-col items-center justify-center bg-plum px-6">
      <div className="w-full max-w-sm">
        <div className="mb-8 flex flex-col items-center text-center">
          <span className="text-6xl">
            <Logo wordmarkClass="text-white" />
          </span>
          <p className="mt-4 text-sm text-white/70">60-Day Pilot Tracker</p>
        </div>

        <form action={action} className="rounded-2xl bg-white p-6 shadow-xl">
          <label htmlFor="password" className="mb-2 block text-sm font-semibold text-plum">
            Team password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            autoFocus
            required
            autoComplete="current-password"
            className="w-full rounded-xl border-2 border-tint bg-tint px-4 py-4 text-lg outline-none focus:border-plum"
            placeholder="••••••••"
          />
          {state?.error && (
            <p className="mt-3 rounded-lg bg-accent/10 px-3 py-2 text-sm font-medium text-accent-dark">
              {state.error}
            </p>
          )}
          <button
            type="submit"
            disabled={pending}
            className="mt-4 w-full rounded-xl bg-plum py-4 text-lg font-bold text-white active:bg-plum-dark disabled:opacity-60"
          >
            {pending ? "Signing in…" : "Sign in"}
          </button>
        </form>
      </div>
    </main>
  );
}

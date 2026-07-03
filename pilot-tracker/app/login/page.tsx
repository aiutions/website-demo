"use client";

import { useActionState } from "react";
import { login } from "@/app/actions";

export default function LoginPage() {
  const [state, action, pending] = useActionState(login, undefined);

  return (
    <main className="flex min-h-dvh flex-col items-center justify-center bg-plum px-6">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-accent text-3xl font-black text-white shadow-lg">
            BG
          </div>
          <h1 className="text-2xl font-bold text-white">Better Grow</h1>
          <p className="mt-1 text-sm text-white/70">60-Day Pilot Tracker</p>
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

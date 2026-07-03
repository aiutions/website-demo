import Link from "next/link";
import { cookies } from "next/headers";
import { REP_COOKIE, REPS } from "@/lib/constants";
import { RepSelector } from "@/components/RepSelector";
import { Logo } from "@/components/Logo";
import { logout } from "@/app/actions";

export default async function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const store = await cookies();
  const repRaw = store.get(REP_COOKIE)?.value ?? null;
  const rep = repRaw && (REPS as readonly string[]).includes(repRaw) ? repRaw : null;

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-3xl flex-col">
      <header className="sticky top-0 z-20 bg-plum px-4 pb-3 pt-4 shadow-md">
        <div className="flex items-center justify-between gap-3">
          <Link href="/dashboard" className="flex items-center gap-2.5">
            <span className="text-[26px]">
              <Logo wordmarkClass="text-white" sub={null} />
            </span>
            <span className="leading-tight">
              <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-white/80">
                Bettergrow Holding
              </span>
              <span className="block text-[11px] text-white/60">60-Day Pilot</span>
            </span>
          </Link>
          <div className="flex items-center gap-2">
            <RepSelector current={rep} />
            <form action={logout}>
              <button
                type="submit"
                className="rounded-xl px-2 py-2.5 text-xs font-semibold text-white/60 active:text-white"
                aria-label="Sign out"
              >
                Exit
              </button>
            </form>
          </div>
        </div>
        {rep && (
          <p className="mt-2 rounded-lg bg-accent/90 px-3 py-1.5 text-xs font-bold text-white">
            Rep mode: {rep} — showing only their doors
          </p>
        )}
      </header>

      <main className="flex-1 px-4 pb-28 pt-4">{children}</main>

      <nav className="fixed inset-x-0 bottom-0 z-20 border-t border-plum/10 bg-white pb-[env(safe-area-inset-bottom)]">
        <div className="mx-auto flex max-w-3xl">
          <Link
            href="/dashboard"
            className="flex flex-1 flex-col items-center gap-0.5 py-3 text-xs font-bold text-plum active:bg-tint"
          >
            <span className="text-xl leading-none">📊</span>
            Dashboard
          </Link>
          <Link
            href="/doors"
            className="flex flex-1 flex-col items-center gap-0.5 py-3 text-xs font-bold text-plum active:bg-tint"
          >
            <span className="text-xl leading-none">🚪</span>
            Doors
          </Link>
        </div>
      </nav>
    </div>
  );
}

import Link from "next/link";
import { cookies } from "next/headers";
import { prisma } from "@/lib/prisma";
import {
  REP_COOKIE,
  REPS,
  TIERS,
  STATUSES,
  fmtAED,
} from "@/lib/constants";
import { StatusBadge } from "@/components/StatusBadge";
import { AdvanceButton } from "@/components/AdvanceButton";

export const dynamic = "force-dynamic";

type Search = { rep?: string; tier?: string; status?: string };

function FilterSelect({
  name,
  value,
  options,
  allLabel,
  disabled = false,
}: {
  name: string;
  value: string;
  options: readonly string[];
  allLabel: string;
  disabled?: boolean;
}) {
  return (
    <select
      name={name}
      defaultValue={value}
      disabled={disabled}
      className="min-w-0 flex-1 rounded-xl border-2 border-white bg-white px-2 py-3 text-sm font-semibold text-plum shadow-sm outline-none focus:border-plum disabled:opacity-50"
    >
      <option value="">{allLabel}</option>
      {options.map((o) => (
        <option key={o} value={o}>
          {o}
        </option>
      ))}
    </select>
  );
}

export default async function DoorsPage({
  searchParams,
}: {
  searchParams: Promise<Search>;
}) {
  const sp = await searchParams;
  const store = await cookies();
  const repCookieRaw = store.get(REP_COOKIE)?.value ?? null;
  const repMode =
    repCookieRaw && (REPS as readonly string[]).includes(repCookieRaw) ? repCookieRaw : null;

  // Rep mode pins the rep filter; otherwise the query param applies.
  const rep = repMode ?? (sp.rep && (REPS as readonly string[]).includes(sp.rep) ? sp.rep : "");
  const tier = sp.tier && (TIERS as readonly string[]).includes(sp.tier) ? sp.tier : "";
  const status = sp.status && (STATUSES as readonly string[]).includes(sp.status) ? sp.status : "";

  const doors = await prisma.door.findMany({
    where: {
      ...(rep ? { rep } : {}),
      ...(tier ? { tier } : {}),
      ...(status ? { status } : {}),
    },
    orderBy: [{ rep: "asc" }, { tier: "asc" }, { account: "asc" }],
  });

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-black text-plum">Doors</h1>

      <form method="GET" className="flex gap-2">
        <FilterSelect
          name="rep"
          value={rep}
          options={REPS}
          allLabel="All reps"
          disabled={!!repMode}
        />
        <FilterSelect name="tier" value={tier} options={TIERS} allLabel="All tiers" />
        <FilterSelect name="status" value={status} options={STATUSES} allLabel="All statuses" />
        <button
          type="submit"
          className="rounded-xl bg-plum px-4 py-3 text-sm font-bold text-white active:bg-plum-dark"
        >
          Go
        </button>
      </form>

      <p className="text-xs font-semibold text-[#6b5563]">
        {doors.length} door{doors.length === 1 ? "" : "s"}
      </p>

      <ul className="space-y-3">
        {doors.map((d) => (
          <li key={d.id}>
            <Link
              href={`/doors/${d.id}`}
              className="block rounded-2xl bg-white p-4 shadow-sm active:bg-tint"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="truncate font-bold text-plum">{d.account}</p>
                  <p className="mt-0.5 text-xs text-[#6b5563]">
                    {d.tier} · {d.area} · {d.rep}
                  </p>
                </div>
                <StatusBadge status={d.status} />
              </div>
              <div className="mt-3 flex items-center justify-between gap-3">
                <span className="text-sm font-bold text-accent">{fmtAED(d.bundleValueAED)}</span>
                {repMode && <AdvanceButton doorId={d.id} status={d.status} />}
              </div>
            </Link>
          </li>
        ))}
        {doors.length === 0 && (
          <li className="rounded-2xl bg-white p-6 text-center text-sm text-[#6b5563] shadow-sm">
            No doors match these filters.
          </li>
        )}
      </ul>
    </div>
  );
}

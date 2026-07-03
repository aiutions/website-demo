import { cookies } from "next/headers";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import {
  REP_COOKIE,
  REPS,
  TIERS,
  STATUSES,
  fmtAED,
  fmtDateTime,
  isRetail,
  type Status,
} from "@/lib/constants";
import { STATUS_COLOR } from "@/lib/ui";

export const dynamic = "force-dynamic";

function KpiCard({
  label,
  value,
  sub,
  accent = false,
}: {
  label: string;
  value: string;
  sub?: string;
  accent?: boolean;
}) {
  return (
    <div className="rounded-2xl bg-white p-4 shadow-sm">
      <p className="text-[11px] font-bold uppercase tracking-wide text-plum-soft">{label}</p>
      <p className={`mt-1 text-2xl font-black ${accent ? "text-accent" : "text-plum"}`}>{value}</p>
      {sub && <p className="mt-0.5 text-xs text-[#6b5563]">{sub}</p>}
    </div>
  );
}

function StackedBar({
  label,
  counts,
  total,
}: {
  label: string;
  counts: Partial<Record<Status, number>>;
  total: number;
}) {
  return (
    <div>
      <div className="mb-1 flex items-baseline justify-between">
        <span className="text-sm font-bold text-plum">{label}</span>
        <span className="text-xs text-[#6b5563]">{total} doors</span>
      </div>
      <div className="flex h-6 w-full overflow-hidden rounded-lg bg-[#eee6eb]">
        {STATUSES.map((s) => {
          const n = counts[s] ?? 0;
          if (!n || !total) return null;
          return (
            <div
              key={s}
              style={{ width: `${(n / total) * 100}%`, background: STATUS_COLOR[s] }}
              className="flex items-center justify-center text-[10px] font-bold text-white"
              title={`${s}: ${n}`}
            >
              {n}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default async function DashboardPage() {
  const store = await cookies();
  const repRaw = store.get(REP_COOKIE)?.value ?? null;
  const rep = repRaw && (REPS as readonly string[]).includes(repRaw) ? repRaw : null;
  const where = rep ? { rep } : {};

  const [doors, activities] = await Promise.all([
    prisma.door.findMany({
      where,
      include: {
        sellThrough: { orderBy: { weekNumber: "desc" } },
        outcome: true,
      },
    }),
    prisma.activity.findMany({ orderBy: { createdAt: "desc" }, take: 12 }),
  ]);

  // KPIs
  const pitched = doors.filter((d) => d.status !== "Not Pitched");
  const acceptedOrDelivered = doors.filter(
    (d) => d.status === "Accepted" || d.status === "Delivered",
  );
  const acceptanceRate = pitched.length
    ? (acceptedOrDelivered.length / pitched.length) * 100
    : null;

  const deliveredValue = doors
    .filter((d) => d.status === "Delivered")
    .reduce((sum, d) => sum + d.bundleValueAED, 0);

  const retailWithData = doors.filter((d) => isRetail(d.tier) && d.sellThrough.length > 0);
  const avgSellThrough = retailWithData.length
    ? retailWithData.reduce((sum, d) => sum + d.sellThrough[0].cumulativePercent, 0) /
      retailWithData.length
    : null;

  const outcomes = doors.map((d) => d.outcome).filter((o) => o !== null);
  const totalReturns = outcomes.reduce((sum, o) => sum + o.returnsAED, 0);
  const convertedYes = outcomes.filter((o) => o.converted === "Yes");
  const convertedNo = outcomes.filter((o) => o.converted === "No");
  const conversionRate =
    convertedYes.length + convertedNo.length
      ? (convertedYes.length / (convertedYes.length + convertedNo.length)) * 100
      : null;
  const weeklyStandingOrder = convertedYes.reduce(
    (sum, o) => sum + (o.standingOrderAEDPerWeek ?? 0),
    0,
  );

  // Breakdowns
  const byRep = (rep ? [rep] : [...REPS]).map((r) => {
    const ds = doors.filter((d) => d.rep === r);
    const counts: Partial<Record<Status, number>> = {};
    ds.forEach((d) => (counts[d.status as Status] = (counts[d.status as Status] ?? 0) + 1));
    return { label: r, counts, total: ds.length };
  });
  const byTier = TIERS.map((t) => {
    const ds = doors.filter((d) => d.tier === t);
    const counts: Partial<Record<Status, number>> = {};
    ds.forEach((d) => (counts[d.status as Status] = (counts[d.status as Status] ?? 0) + 1));
    return { label: t, counts, total: ds.length };
  }).filter((row) => row.total > 0);

  const pct = (v: number | null) => (v === null ? "—" : `${v.toFixed(0)}%`);

  return (
    <div className="space-y-6">
      <h1 className="text-xl font-black text-plum">Dashboard{rep ? ` · ${rep}` : ""}</h1>

      <section className="grid grid-cols-2 gap-3">
        <KpiCard
          label="Doors pitched"
          value={`${pitched.length} / ${doors.length}`}
        />
        <KpiCard
          label="Acceptance rate"
          value={pct(acceptanceRate)}
          sub={`${acceptedOrDelivered.length} of ${pitched.length} pitched`}
        />
        <KpiCard label="Delivered value" value={fmtAED(deliveredValue)} accent />
        <KpiCard
          label="Avg sell-through"
          value={pct(avgSellThrough)}
          sub={retailWithData.length ? `${retailWithData.length} retail doors reporting` : "No entries yet"}
        />
        <KpiCard label="Total returns" value={fmtAED(totalReturns)} />
        <KpiCard
          label="Conversion rate"
          value={pct(conversionRate)}
          sub={
            convertedYes.length + convertedNo.length
              ? `${convertedYes.length} yes · ${convertedNo.length} no`
              : "No decisions yet"
          }
        />
        <div className="col-span-2">
          <KpiCard
            label="Weekly standing orders"
            value={`${fmtAED(weeklyStandingOrder)} / week`}
            sub={`${convertedYes.length} converted door${convertedYes.length === 1 ? "" : "s"}`}
            accent
          />
        </div>
      </section>

      <section className="rounded-2xl bg-white p-4 shadow-sm">
        <h2 className="mb-3 text-sm font-black uppercase tracking-wide text-plum">By rep</h2>
        <div className="space-y-3">
          {byRep.map((row) => (
            <StackedBar key={row.label} {...row} />
          ))}
        </div>
        <h2 className="mb-3 mt-6 text-sm font-black uppercase tracking-wide text-plum">By tier</h2>
        <div className="space-y-3">
          {byTier.map((row) => (
            <StackedBar key={row.label} {...row} />
          ))}
        </div>
        <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1">
          {STATUSES.map((s) => (
            <span key={s} className="flex items-center gap-1.5 text-[11px] text-[#6b5563]">
              <span className="h-2.5 w-2.5 rounded-sm" style={{ background: STATUS_COLOR[s] }} />
              {s}
            </span>
          ))}
        </div>
      </section>

      <section className="rounded-2xl bg-white p-4 shadow-sm">
        <h2 className="mb-3 text-sm font-black uppercase tracking-wide text-plum">Activity</h2>
        {activities.length === 0 ? (
          <p className="text-sm text-[#6b5563]">Nothing logged yet.</p>
        ) : (
          <ul className="divide-y divide-tint">
            {activities.map((a) => (
              <li key={a.id} className="flex items-start gap-3 py-2.5">
                <span className="mt-0.5 rounded-md bg-tint px-2 py-0.5 text-[10px] font-bold text-plum">
                  {a.action}
                </span>
                <span className="flex-1 text-sm leading-snug">
                  {a.account && (
                    <span className="font-semibold text-plum">
                      {a.doorId ? (
                        <Link href={`/doors/${a.doorId}`} className="underline decoration-plum/30">
                          {a.account}
                        </Link>
                      ) : (
                        a.account
                      )}
                      {": "}
                    </span>
                  )}
                  {a.detail}
                </span>
                <span className="whitespace-nowrap text-[11px] text-[#8d8590]">
                  {fmtDateTime(a.createdAt)}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

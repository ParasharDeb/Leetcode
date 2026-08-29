import type { SessionUser } from "@/src/shared/types/domain";

interface StatStripProps {
  user: SessionUser;
  acceptance: number;
  totalUsers: number;
}

/** Five numbers that describe the account, kept deliberately flat. */
export function StatStrip({ user, acceptance, totalUsers }: StatStripProps) {
  return (
    <dl className="grid grid-cols-2 border border-line bg-surface sm:grid-cols-3 lg:grid-cols-5">
      <Cell label="rating" value={user.rating} accent="text-ink" />
      <Cell label="college rank" value={`#${user.collegeRank} / ${totalUsers}`} accent="text-ink" />
      <Cell label="solved" value={user.solved} accent="text-ink" />
      <Cell label="streak" value={`${user.streakDays}d`} accent="text-term-amber" />
      <Cell label="acceptance" value={`${acceptance.toFixed(0)}%`} accent="text-term" />
    </dl>
  );
}

function Cell({
  label,
  value,
  accent,
}: {
  label: string;
  value: string | number;
  accent: string;
}) {
  return (
    <div className="border-r border-b border-line px-3 py-2 last:border-r-0">
      <dt className="text-[10px] tracking-[0.18em] text-ink-faint uppercase">{label}</dt>
      <dd className={`mt-0.5 text-[17px] tabular-nums ${accent}`}>{value}</dd>
    </div>
  );
}

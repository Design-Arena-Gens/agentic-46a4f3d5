type MetricCardProps = {
  label: string;
  value: string;
  accent?: "positive" | "negative" | "neutral";
  hint?: string;
};

const accentMap: Record<NonNullable<MetricCardProps["accent"]>, string> = {
  positive: "text-emerald-400",
  negative: "text-rose-400",
  neutral: "text-slate-200"
};

export function MetricCard({ label, value, accent = "neutral", hint }: MetricCardProps) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6 shadow-lg shadow-black/30">
      <p className="text-sm uppercase tracking-wide text-slate-400">{label}</p>
      <p className={`mt-3 text-3xl font-semibold ${accentMap[accent]}`}>{value}</p>
      {hint ? <p className="mt-2 text-xs text-slate-500">{hint}</p> : null}
    </div>
  );
}

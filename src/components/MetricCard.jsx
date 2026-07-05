import AnimatedNumber from "./AnimatedNumber.jsx";

export default function MetricCard({ value, label }) {
  return (
    <div className="rounded-lg border border-moss/15 bg-surface p-5 shadow-soft transition hover:-translate-y-1 hover:border-moss/35 hover:shadow-lg">
      <AnimatedNumber value={value} className="text-3xl font-semibold text-pine" />
      <p className="mt-2 text-sm leading-6 text-graphite">{label}</p>
    </div>
  );
}

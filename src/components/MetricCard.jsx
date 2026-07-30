import AnimatedNumber from "./AnimatedNumber.jsx";

export default function MetricCard({ value, label }) {
  return (
    <div className="rounded-[11px] border border-moss/[0.18] bg-surface p-[21px] transition duration-200 hover:-translate-y-1 hover:border-moss/50 hover:shadow-hover">
      <AnimatedNumber
        value={value}
        className="font-display text-[34px] font-semibold tracking-[-0.02em] text-moss"
      />
      <p className="mt-2 text-[13.5px] leading-[22px] text-muted2">{label}</p>
    </div>
  );
}

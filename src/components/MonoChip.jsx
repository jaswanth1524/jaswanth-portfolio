const toneClass = {
  default: "border-moss/20 text-muted2",
  moss: "border-moss/25 bg-moss/[0.08] text-moss",
  clay: "border-clay/30 bg-clay/[0.08] text-clay",
  quiet: "border-moss/20 bg-panel2/50 text-muted2",
};

/**
 * Mono metadata chip — stack tags, pipeline stages, tech marquee entries.
 * Replaces the old dual-purpose Pill; the interactive variant is FilterChip.
 */
export default function MonoChip({ children, tone = "default", className = "" }) {
  return (
    <span
      className={`inline-flex items-center rounded-[5px] border px-2 py-[3px] font-mono text-[11px] font-medium leading-5 ${
        toneClass[tone] ?? toneClass.default
      } ${className}`}
    >
      {children}
    </span>
  );
}

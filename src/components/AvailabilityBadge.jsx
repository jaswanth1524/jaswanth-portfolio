/**
 * Status pill with a pulsing dot. The pulse is a CSS animation so the global
 * prefers-reduced-motion rule in index.css stops it without a JS branch.
 */
export default function AvailabilityBadge({ availability, className = "" }) {
  if (!availability?.available) return null;

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border border-moss/20 bg-panel2/60 px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-muted ${className}`}
    >
      <span className="relative flex h-2 w-2">
        <span className="pulse-ring absolute inline-flex h-full w-full rounded-full bg-live" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-live" />
      </span>
      {availability.status}
    </span>
  );
}

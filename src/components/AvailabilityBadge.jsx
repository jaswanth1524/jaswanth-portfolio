import { motion, useReducedMotion } from "framer-motion";

export default function AvailabilityBadge({ availability, className = "" }) {
  if (!availability?.available) return null;

  const prefersReducedMotion = useReducedMotion();

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border border-moss/20 bg-surface/80 px-3 py-1 text-sm font-medium text-graphite shadow-sm backdrop-blur ${className}`}
    >
      <span className="relative flex h-2.5 w-2.5">
        {!prefersReducedMotion ? (
          <motion.span
            className="absolute inline-flex h-full w-full rounded-full bg-emerald-500"
            initial={{ opacity: 0.6, scale: 1 }}
            animate={{ opacity: 0, scale: 2.2 }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeOut" }}
          />
        ) : null}
        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
      </span>
      {availability.status}
    </span>
  );
}

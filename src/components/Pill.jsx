export default function Pill({ children, variant = "default", onClick, isActive = false }) {
  const styles =
    variant === "dark" || isActive
      ? "border-pine/30 bg-pine text-white"
      : "border-moss/15 bg-surface text-graphite";

  const className = `inline-flex min-h-9 max-w-full items-center rounded-full border px-3 py-1 text-sm font-medium leading-snug shadow-sm ${styles} ${
    onClick ? "transition hover:-translate-y-0.5 hover:shadow-md" : ""
  }`;

  if (onClick) {
    return (
      <button type="button" onClick={onClick} className={className} aria-pressed={isActive}>
        {children}
      </button>
    );
  }

  return <span className={className}>{children}</span>;
}

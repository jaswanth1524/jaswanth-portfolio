export default function Pill({ children, variant = "default" }) {
  const styles =
    variant === "dark"
      ? "border-pine/30 bg-pine text-pearl"
      : "border-moss/15 bg-white text-graphite";

  return (
    <span
      className={`inline-flex min-h-9 max-w-full items-center rounded-full border px-3 py-1 text-sm font-medium leading-snug shadow-sm ${styles}`}
    >
      {children}
    </span>
  );
}

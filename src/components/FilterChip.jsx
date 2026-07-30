export default function FilterChip({ children, isActive = false, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={isActive}
      className={`rounded-md border px-2.5 py-[5px] font-mono text-[11.5px] font-medium leading-5 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-moss focus-visible:ring-offset-2 focus-visible:ring-offset-linen ${
        isActive
          ? "border-moss/55 bg-moss/[0.14] text-moss2"
          : "border-moss/20 text-muted2 hover:border-moss/45 hover:text-moss"
      }`}
    >
      {children}
    </button>
  );
}

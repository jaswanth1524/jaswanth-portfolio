import MonoChip from "./MonoChip.jsx";

/** A skill domain rendered as a table-ish "schema" card. */
export default function SkillGroup({ title, items, position }) {
  const featuredItems = items.slice(0, 3);
  const remainingItems = items.slice(3);

  return (
    <article className="h-full overflow-hidden rounded-[11px] border border-moss/[0.18] bg-surface transition duration-200 hover:-translate-y-1 hover:border-moss/50 hover:shadow-hover">
      <div className="flex items-center justify-between gap-3 border-b border-moss/[0.14] bg-panel2/40 px-[19px] py-[15px]">
        <div className="flex items-baseline gap-2.5">
          <span className="font-mono text-[11px] font-bold text-clay">
            {String(position).padStart(2, "0")}
          </span>
          <h3 className="font-display text-[16.5px] font-semibold text-ink">{title}</h3>
        </div>
        <span className="shrink-0 font-mono text-[10.5px] font-medium text-muted3">
          {items.length} cols
        </span>
      </div>
      <div className="p-[19px]">
        <div className="mb-4 grid gap-2 sm:grid-cols-3">
          {featuredItems.map((item) => (
            <div
              key={item}
              className="rounded-[7px] border border-moss/20 bg-moss/[0.07] px-[11px] py-2.5 text-[12.5px] font-semibold text-ink"
            >
              {item}
            </div>
          ))}
        </div>
        <div className="flex flex-wrap gap-1.5">
          {remainingItems.map((item) => (
            <MonoChip key={item}>{item}</MonoChip>
          ))}
        </div>
      </div>
    </article>
  );
}

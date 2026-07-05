import Pill from "./Pill.jsx";

export default function SkillGroup({ title, items, icon: Icon }) {
  const featuredItems = items.slice(0, 3);
  const remainingItems = items.slice(3);

  return (
    <article className="group rounded-lg border border-moss/15 bg-surface p-5 shadow-soft transition hover:-translate-y-1 hover:border-moss/35 hover:shadow-lg">
      <div className="mb-5 flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-md bg-linen text-moss transition group-hover:bg-moss group-hover:text-white">
            <Icon aria-hidden="true" size={21} strokeWidth={2} />
          </span>
          <div>
            <h3 className="text-lg font-semibold text-ink">{title}</h3>
            <p className="mt-1 text-sm text-graphite">{items.length} core skills</p>
          </div>
        </div>
        <span className="rounded-full border border-clay/20 bg-linen px-3 py-1 text-xs font-semibold uppercase text-clay">
          Focus
        </span>
      </div>
      <div className="mb-4 grid gap-2 sm:grid-cols-3">
        {featuredItems.map((item) => (
          <div
            key={item}
            className="rounded-md border border-moss/10 bg-linen/70 px-3 py-2 text-sm font-semibold text-ink"
          >
            {item}
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        {remainingItems.map((item) => (
          <Pill key={item}>{item}</Pill>
        ))}
      </div>
    </article>
  );
}

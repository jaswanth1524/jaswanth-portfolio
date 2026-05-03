import Pill from "./Pill.jsx";

export default function SkillGroup({ title, items, icon: Icon }) {
  return (
    <article className="rounded-lg border border-moss/15 bg-white p-5 shadow-soft">
      <div className="mb-4 flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-md bg-linen text-moss">
          <Icon aria-hidden="true" size={20} strokeWidth={2} />
        </span>
        <h3 className="text-lg font-semibold text-ink">{title}</h3>
      </div>
      <div className="flex flex-wrap gap-2">
        {items.map((item) => (
          <Pill key={item}>{item}</Pill>
        ))}
      </div>
    </article>
  );
}


import { CheckCircle2 } from "lucide-react";

export default function ExperienceItem({ item }) {
  return (
    <article className="rounded-lg border border-moss/15 bg-white p-6 shadow-soft">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h3 className="text-xl font-semibold text-ink">{item.role}</h3>
          <p className="mt-1 text-sm font-semibold uppercase text-moss">
            {item.company}
          </p>
          <p className="mt-2 max-w-3xl leading-7 text-graphite">{item.description}</p>
        </div>
        <div className="grid gap-2 sm:justify-items-end">
          <span className="inline-flex min-h-9 shrink-0 items-center rounded-full border border-clay/20 bg-linen px-3 text-sm font-semibold text-clay">
            {item.period}
          </span>
          {item.location ? (
            <span className="text-sm font-medium text-graphite">{item.location}</span>
          ) : null}
        </div>
      </div>
      <ul className="mt-5 grid gap-3">
        {item.bullets.map((bullet) => (
          <li key={bullet} className="flex gap-3 text-sm leading-6 text-graphite">
            <CheckCircle2
              aria-hidden="true"
              className="mt-1 shrink-0 text-moss"
              size={18}
              strokeWidth={2}
            />
            <span>{bullet}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}

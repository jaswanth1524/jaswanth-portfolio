import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import Pill from "./Pill.jsx";

export default function ProjectCard({ project }) {
  return (
    <article className="group flex h-full flex-col rounded-lg border border-moss/15 bg-surface p-5 shadow-soft transition hover:-translate-y-1 hover:border-moss/35 hover:shadow-lg">
      <div className="mb-4 flex items-start justify-between gap-4">
        <div>
          <p className="inline-flex rounded-full border border-moss/15 bg-linen px-3 py-1 text-xs font-semibold uppercase text-moss">
            {project.category}
          </p>
          <h3 className="mt-2 text-xl font-semibold text-ink">{project.title}</h3>
        </div>
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-linen text-clay transition group-hover:bg-clay group-hover:text-white">
          <ArrowUpRight aria-hidden="true" size={20} strokeWidth={2} />
        </span>
      </div>
      <p className="leading-7 text-graphite">{project.description}</p>
      <ul className="mt-4 grid gap-3 text-sm leading-6 text-graphite">
        {project.outcomes.map((outcome) => (
          <li key={outcome} className="flex gap-2">
            <CheckCircle2
              aria-hidden="true"
              className="mt-1 shrink-0 text-moss"
              size={17}
              strokeWidth={2}
            />
            <span>{outcome}</span>
          </li>
        ))}
      </ul>
      <div className="mt-auto flex flex-wrap gap-2 pt-5">
        {project.stack.map((item) => (
          <Pill key={item}>{item}</Pill>
        ))}
      </div>
    </article>
  );
}

import { ArrowUpRight } from "lucide-react";
import Pill from "./Pill.jsx";

export default function ProjectCard({ project }) {
  return (
    <article className="flex h-full flex-col rounded-lg border border-moss/15 bg-white p-5 shadow-soft">
      <div className="mb-4 flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-moss">{project.category}</p>
          <h3 className="mt-2 text-xl font-semibold text-ink">{project.title}</h3>
        </div>
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-linen text-clay">
          <ArrowUpRight aria-hidden="true" size={20} strokeWidth={2} />
        </span>
      </div>
      <p className="leading-7 text-graphite">{project.description}</p>
      <ul className="mt-4 grid gap-2 text-sm leading-6 text-graphite">
        {project.outcomes.map((outcome) => (
          <li key={outcome}>- {outcome}</li>
        ))}
      </ul>
      <div className="mt-5 flex flex-wrap gap-2">
        {project.stack.map((item) => (
          <Pill key={item}>{item}</Pill>
        ))}
      </div>
    </article>
  );
}


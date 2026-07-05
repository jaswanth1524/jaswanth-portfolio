import { ArrowUpRight, CheckCircle2, ExternalLink, Github } from "lucide-react";
import Pill from "./Pill.jsx";

const categoryAccent = {
  "Data and AI Platform": "bg-moss",
  "Agentic Analytics": "bg-clay",
  "LLM Engineering": "bg-pine",
  "AI Agent": "bg-clay",
  "Data Engineering": "bg-moss",
  "Data Science": "bg-pine",
};

export default function ProjectCard({ project }) {
  const accentClass = categoryAccent[project.category] ?? "bg-moss";

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-lg border border-moss/15 bg-surface p-5 shadow-soft transition hover:-translate-y-1 hover:border-moss/35 hover:shadow-lg">
      <span className={`absolute inset-x-0 top-0 h-1 ${accentClass}`} aria-hidden="true" />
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
      {project.links?.repo || project.links?.demo ? (
        <div className="mt-4 flex gap-4 border-t border-moss/10 pt-4">
          {project.links.repo ? (
            <a
              href={project.links.repo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-graphite transition hover:text-moss focus:outline-none focus:ring-2 focus:ring-moss focus:ring-offset-2"
            >
              <Github aria-hidden="true" size={16} />
              Code
            </a>
          ) : null}
          {project.links.demo ? (
            <a
              href={project.links.demo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-graphite transition hover:text-moss focus:outline-none focus:ring-2 focus:ring-moss focus:ring-offset-2"
            >
              <ExternalLink aria-hidden="true" size={16} />
              Demo
            </a>
          ) : null}
        </div>
      ) : null}
    </article>
  );
}

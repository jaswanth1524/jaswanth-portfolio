import { Check, ExternalLink, Github } from "lucide-react";
import MonoChip from "./MonoChip.jsx";

// Every category in portfolio.js needs an entry here; the fallback exists for
// new categories, not as cover for a missing one.
const categoryAccent = {
  "Data and AI Platform": { bar: "bg-moss", text: "text-moss" },
  "Agentic Analytics": { bar: "bg-clay", text: "text-clay" },
  "LLM Engineering": { bar: "bg-pine", text: "text-moss" },
  "AI Agent": { bar: "bg-clay", text: "text-clay" },
  "Data Engineering": { bar: "bg-moss", text: "text-moss" },
  "Data Science": { bar: "bg-pine", text: "text-moss" },
  "On-Device AI": { bar: "bg-clay", text: "text-clay" },
};

const linkClass =
  "inline-flex items-center gap-1.5 font-mono text-[11.5px] font-medium text-muted2 transition hover:text-moss focus:outline-none focus-visible:ring-2 focus-visible:ring-moss focus-visible:ring-offset-2 focus-visible:ring-offset-surface";

export default function ProjectCard({ project }) {
  const accent = categoryAccent[project.category] ?? categoryAccent["Data and AI Platform"];

  return (
    <article className="relative flex h-full flex-col overflow-hidden rounded-[11px] border border-moss/[0.18] bg-surface p-[21px] transition duration-200 hover:-translate-y-1 hover:border-moss/[0.55] hover:shadow-hover">
      <span className={`absolute inset-x-0 top-0 h-[3px] ${accent.bar}`} aria-hidden="true" />
      <p
        className={`font-mono text-[10.5px] font-medium uppercase tracking-[0.1em] ${accent.text}`}
      >
        {project.category}
      </p>
      <h3 className="mt-2 font-display text-[19.5px] font-semibold tracking-[-0.02em] text-ink">
        {project.title}
      </h3>
      <p className="mt-2.5 text-[13.5px] leading-6 text-muted2">{project.description}</p>
      <ul className="mt-4 grid gap-2.5">
        {project.outcomes.map((outcome) => (
          <li key={outcome} className="flex gap-2.5 text-[13px] leading-[22px] text-graphite">
            <Check aria-hidden="true" className="mt-1 shrink-0 text-moss" size={14} strokeWidth={2.4} />
            <span>{outcome}</span>
          </li>
        ))}
      </ul>
      <div className="mt-auto flex flex-wrap gap-1.5 pt-[17px]">
        {project.stack.map((item) => (
          <MonoChip key={item}>{item}</MonoChip>
        ))}
      </div>
      {project.links?.repo || project.links?.demo ? (
        <div className="mt-4 flex gap-4 border-t border-moss/[0.14] pt-4">
          {project.links.repo ? (
            <a href={project.links.repo} target="_blank" rel="noreferrer" className={linkClass}>
              <Github aria-hidden="true" size={14} />
              code
            </a>
          ) : null}
          {project.links.demo ? (
            <a href={project.links.demo} target="_blank" rel="noreferrer" className={linkClass}>
              <ExternalLink aria-hidden="true" size={14} />
              demo
            </a>
          ) : null}
        </div>
      ) : null}
    </article>
  );
}

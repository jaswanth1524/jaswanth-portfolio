import { useReducedMotion } from "framer-motion";
import { portfolio } from "../data/portfolio.js";

export default function TechMarquee() {
  const prefersReducedMotion = useReducedMotion();
  const items = portfolio.techStack;

  if (prefersReducedMotion) {
    return (
      <div className="border-y border-moss/10 bg-linen/50 py-6">
        <div className="mx-auto flex w-full max-w-7xl flex-wrap justify-center gap-3 px-5 sm:px-6 lg:px-8">
          {items.map((item) => (
            <span
              key={item}
              className="rounded-full border border-moss/15 bg-surface px-4 py-1.5 text-sm font-medium text-graphite"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="marquee-mask overflow-hidden border-y border-moss/10 bg-linen/50 py-6">
      <div className="marquee-track flex w-max gap-3">
        {[...items, ...items].map((item, index) => (
          <span
            key={`${item}-${index}`}
            className="shrink-0 rounded-full border border-moss/15 bg-surface px-4 py-1.5 text-sm font-medium text-graphite"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

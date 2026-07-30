import { useReducedMotion } from "framer-motion";
import { portfolio } from "../data/portfolio.js";

const chipClass =
  "shrink-0 rounded-full border border-moss/20 px-[15px] py-1.5 font-mono text-[12px] font-medium text-ink/[0.62]";

export default function TechMarquee() {
  const prefersReducedMotion = useReducedMotion();
  const items = portfolio.techStack;

  if (prefersReducedMotion) {
    return (
      <div className="border-b border-moss/[0.12] bg-pearl py-[15px]">
        <div className="mx-auto flex w-full max-w-[1320px] flex-wrap justify-center gap-2.5 px-[34px] narrow:px-5">
          {items.map((item) => (
            <span key={item} className={chipClass}>
              {item}
            </span>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="marquee-mask overflow-hidden border-b border-moss/[0.12] bg-pearl py-[15px]">
      <div className="marquee-track flex w-max gap-2.5">
        {[...items, ...items].map((item, index) => (
          <span key={`${item}-${index}`} className={chipClass}>
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

import { motion } from "framer-motion";

/**
 * Shared section wrapper. `step` + `eyebrow` render the design's
 * `// 03 · run log` marker; `counter` is the right-aligned mono readout.
 */
export default function Section({
  id,
  step,
  eyebrow,
  title,
  counter,
  children,
  className = "",
}) {
  return (
    <section
      id={id}
      className={`scroll-mt-20 border-b border-moss/[0.12] py-[76px] narrow:py-14 ${className}`}
    >
      <div className="mx-auto w-full max-w-[1320px] px-[34px] narrow:px-5">
        <motion.div
          className="mb-10"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
        >
          {eyebrow ? (
            <div className="mb-3.5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-moss">
                {step ? `// ${step} · ` : "// "}
                {eyebrow}
              </p>
              {counter ? <p className="font-mono text-[11.5px] text-muted3">{counter}</p> : null}
            </div>
          ) : null}
          <h2 className="max-w-[760px] font-display text-[40px] font-semibold leading-[1.12] tracking-[-0.028em] text-ink stack:text-[32px] narrow:text-[27px]">
            {title}
          </h2>
        </motion.div>
        {children}
      </div>
    </section>
  );
}

import { motion } from "framer-motion";

export default function Section({ id, eyebrow, title, children, className = "" }) {
  return (
    <section id={id} className={`scroll-mt-24 py-14 sm:py-20 ${className}`}>
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-6 lg:px-8">
        <motion.div
          className="mb-8 max-w-3xl sm:mb-10"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
        >
          {eyebrow ? (
            <p className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-moss">
              <span className="h-3 w-1 rounded-full bg-clay" aria-hidden="true" />
              {eyebrow}
            </p>
          ) : null}
          <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            {title}
          </h2>
        </motion.div>
        {children}
      </div>
    </section>
  );
}

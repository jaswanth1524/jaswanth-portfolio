export default function Section({ id, eyebrow, title, children, className = "" }) {
  return (
    <section id={id} className={`scroll-mt-24 py-14 sm:py-20 ${className}`}>
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="mb-8 max-w-3xl sm:mb-10">
          {eyebrow ? (
            <p className="mb-3 text-sm font-semibold uppercase text-moss">
              {eyebrow}
            </p>
          ) : null}
          <h2 className="text-3xl font-semibold text-ink sm:text-4xl">{title}</h2>
        </div>
        {children}
      </div>
    </section>
  );
}

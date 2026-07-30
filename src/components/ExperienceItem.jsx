/** One row of the "run log": a meta rail plus the role's detail column. */
export default function ExperienceItem({ item }) {
  const isRunning = /present|now/i.test(item.period);

  return (
    <article className="grid grid-cols-[206px_1fr] gap-[26px] rounded-[11px] border border-moss/[0.16] bg-surface px-[26px] py-6 transition duration-200 hover:border-moss/45 hover:shadow-hover stack:grid-cols-1 stack:gap-[18px]">
      <div className="flex flex-col gap-[9px] border-r border-moss/[0.14] pr-[22px] stack:flex-row stack:flex-wrap stack:items-center stack:gap-3 stack:border-b stack:border-r-0 stack:pb-3.5 stack:pr-0">
        <p
          className={`font-mono text-[10.5px] font-medium uppercase tracking-[0.1em] ${
            isRunning ? "text-live" : "text-muted3"
          }`}
        >
          {isRunning ? "● running" : "✓ completed"}
        </p>
        <p className="text-[15px] font-semibold text-ink">{item.company}</p>
        <p className="font-mono text-[12px] font-medium text-muted2">{item.period}</p>
        {item.location ? (
          <p className="text-[12px] leading-[19px] text-muted3">{item.location}</p>
        ) : null}
      </div>

      <div className="min-w-0">
        <h3 className="font-display text-[21px] font-semibold tracking-[-0.02em] text-ink">
          {item.role}
        </h3>
        <p className="mt-2.5 max-w-[80ch] text-[14.5px] leading-[26px] text-muted2">
          {item.description}
        </p>
        <ul className="mt-4 grid gap-2.5">
          {item.bullets.map((bullet) => (
            <li key={bullet} className="flex gap-[11px] text-[14px] leading-6 text-graphite">
              <span
                className="mt-[9px] h-[5px] w-[5px] shrink-0 rounded-full bg-moss"
                aria-hidden="true"
              />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

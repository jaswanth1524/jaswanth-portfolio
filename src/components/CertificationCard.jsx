import { Award, ExternalLink } from "lucide-react";
import MonoChip from "./MonoChip.jsx";

const tierClass = {
  Professional: "border-clay/[0.34] text-clay",
  Associate: "border-moss/30 text-moss",
  Foundational: "border-moss/30 text-moss",
  Specialization: "border-muted2/30 text-muted2",
  "Professional Cert": "border-muted2/30 text-muted2",
};

function MetaRow({ label, value, breakAll = false }) {
  return (
    <div className="flex justify-between gap-2.5 border-t border-moss/[0.14] pt-[7px]">
      <dt className="text-muted3">{label}</dt>
      <dd className={`text-graphite ${breakAll ? "break-all text-right" : ""}`}>{value}</dd>
    </div>
  );
}

export default function CertificationCard({ certification }) {
  const tier = tierClass[certification.tier] ?? tierClass.Associate;

  return (
    <article className="flex h-full flex-col rounded-[11px] border border-moss/[0.18] bg-surface p-[21px] transition duration-200 hover:-translate-y-1 hover:border-moss/50 hover:shadow-hover">
      <div className="mb-4 flex items-start justify-between gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-md bg-moss/[0.1] text-moss">
          <Award aria-hidden="true" size={20} strokeWidth={2} />
        </span>
        {certification.tier ? (
          <span
            className={`rounded border px-1.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.08em] ${tier}`}
          >
            {certification.tier}
          </span>
        ) : null}
      </div>
      <p className="font-mono text-[10.5px] font-medium uppercase tracking-[0.1em] text-muted3">
        {certification.issuer}
      </p>
      <h3 className="mt-2 font-display text-[16.5px] font-semibold leading-[1.32] text-ink">
        {certification.name}
      </h3>
      <p className="mt-2.5 text-[13px] leading-[22px] text-muted2">{certification.focus}</p>

      <dl className="mt-4 grid gap-[7px] font-mono text-[11.5px] font-medium">
        {certification.issued ? <MetaRow label="issued" value={certification.issued} /> : null}
        {certification.expires ? <MetaRow label="expires" value={certification.expires} /> : null}
        {certification.credentialId ? (
          <MetaRow label="id" value={certification.credentialId} breakAll />
        ) : null}
      </dl>

      {certification.skills?.length ? (
        <div className="mt-4 flex flex-wrap gap-1.5">
          {certification.skills.map((skill) => (
            <MonoChip key={skill}>{skill}</MonoChip>
          ))}
        </div>
      ) : null}

      {certification.credentialUrl ? (
        <a
          href={certification.credentialUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-auto inline-flex items-center gap-2 pt-5 font-mono text-[11.5px] font-medium text-moss transition hover:text-moss2 focus:outline-none focus-visible:ring-2 focus-visible:ring-moss focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
        >
          <ExternalLink aria-hidden="true" size={14} />
          verify credential
        </a>
      ) : null}
    </article>
  );
}

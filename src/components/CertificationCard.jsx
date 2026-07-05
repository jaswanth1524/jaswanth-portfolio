import { Award, ExternalLink } from "lucide-react";
import Pill from "./Pill.jsx";

export default function CertificationCard({ certification }) {
  return (
    <article className="flex h-full flex-col rounded-lg border border-moss/15 bg-surface p-5 shadow-soft">
      <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-md bg-pine text-white">
        <Award aria-hidden="true" size={22} strokeWidth={2} />
      </div>
      <p className="text-sm font-semibold text-moss">{certification.issuer}</p>
      <h3 className="mt-2 text-xl font-semibold text-ink">{certification.name}</h3>
      <p className="mt-3 text-sm leading-6 text-graphite">{certification.focus}</p>
      <dl className="mt-4 grid gap-2 text-sm text-graphite">
        {certification.issued ? (
          <div className="grid gap-1 border-t border-moss/10 pt-2 sm:grid-cols-[auto_1fr] sm:items-start sm:gap-4">
            <dt className="font-semibold text-ink">Issued</dt>
            <dd className="sm:text-right">{certification.issued}</dd>
          </div>
        ) : null}
        {certification.expires ? (
          <div className="grid gap-1 border-t border-moss/10 pt-2 sm:grid-cols-[auto_1fr] sm:items-start sm:gap-4">
            <dt className="font-semibold text-ink">Expires</dt>
            <dd className="sm:text-right">{certification.expires}</dd>
          </div>
        ) : null}
        {certification.credentialId ? (
          <div className="grid gap-1 border-t border-moss/10 pt-2 sm:grid-cols-[auto_1fr] sm:items-start sm:gap-4">
            <dt className="font-semibold text-ink">Credential ID</dt>
            <dd className="break-all sm:text-right">{certification.credentialId}</dd>
          </div>
        ) : null}
      </dl>
      {certification.skills?.length ? (
        <div className="mt-4 flex flex-wrap gap-2">
          {certification.skills.map((skill) => (
            <Pill key={skill}>{skill}</Pill>
          ))}
        </div>
      ) : null}
      {certification.credentialUrl ? (
        <a
          href={certification.credentialUrl}
          className="mt-5 inline-flex min-h-10 items-center justify-center gap-2 rounded-md border border-moss/20 px-4 text-sm font-semibold text-pine transition hover:border-moss/50 hover:text-moss focus:outline-none focus:ring-2 focus:ring-moss focus:ring-offset-2"
          target="_blank"
          rel="noreferrer"
        >
          <ExternalLink aria-hidden="true" size={16} />
          Show credential
        </a>
      ) : null}
    </article>
  );
}

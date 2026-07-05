import { Github, Linkedin, Mail } from "lucide-react";

const icons = {
  github: Github,
  linkedin: Linkedin,
  mail: Mail,
};

export default function ContactCard({ link }) {
  const Icon = icons[link.type] ?? Mail;

  return (
    <a
      href={link.href}
      className="group flex min-h-28 items-center gap-4 rounded-lg border border-moss/15 bg-surface p-5 shadow-soft transition hover:-translate-y-1 hover:border-moss/40 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-moss focus:ring-offset-2"
    >
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-linen text-moss transition group-hover:bg-moss group-hover:text-white">
        <Icon aria-hidden="true" size={21} strokeWidth={2} />
      </span>
      <span className="min-w-0">
        <span className="block font-semibold text-ink">{link.label}</span>
        <span className="mt-1 block break-words text-sm text-graphite">{link.value}</span>
      </span>
    </a>
  );
}

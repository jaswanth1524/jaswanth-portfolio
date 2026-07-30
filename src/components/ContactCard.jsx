import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";

const icons = {
  github: Github,
  linkedin: Linkedin,
  mail: Mail,
};

export default function ContactCard({ link }) {
  const Icon = icons[link.type] ?? Mail;
  const isExternal = link.href.startsWith("http");

  return (
    <a
      href={link.href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noreferrer" : undefined}
      className="group flex items-center gap-4 rounded-[11px] border border-moss/[0.18] bg-surface p-[21px] transition duration-200 hover:-translate-y-1 hover:border-moss/[0.55] hover:shadow-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-moss focus-visible:ring-offset-2 focus-visible:ring-offset-linen"
    >
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-moss/[0.1] text-moss transition group-hover:bg-moss group-hover:text-onaccent">
        <Icon aria-hidden="true" size={19} strokeWidth={2} />
      </span>
      <span className="min-w-0">
        <span className="block text-[14px] font-semibold text-ink">{link.label}</span>
        <span className="mt-0.5 block break-words font-mono text-[11.5px] text-muted2">
          {link.value}
        </span>
      </span>
      <ArrowUpRight aria-hidden="true" className="shrink-0 text-muted3" size={16} />
    </a>
  );
}

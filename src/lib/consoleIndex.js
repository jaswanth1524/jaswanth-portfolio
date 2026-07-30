import { portfolio } from "../data/portfolio.js";

/**
 * Flat search index for the command palette, derived from the data file so a
 * new project or certification shows up without touching the palette.
 */
export function buildSearchIndex() {
  const email = portfolio.contact.links.find((link) => link.type === "mail");
  const github = portfolio.contact.links.find((link) => link.type === "github");

  return [
    ...portfolio.projects.map((project) => ({
      kind: "project",
      title: project.title,
      sub: project.description,
      href: "#projects",
    })),
    ...portfolio.experience.map((item) => ({
      kind: "role",
      title: `${item.role} · ${item.company}`,
      sub: `${item.period} — ${item.description}`,
      href: "#experience",
    })),
    ...portfolio.certifications.map((certification) => ({
      kind: "cert",
      title: certification.name,
      sub: `${certification.issuer} · ${certification.issued}`,
      href: "#certifications",
    })),
    ...portfolio.skills.map((group) => ({
      kind: "skills",
      title: group.title,
      sub: group.items.join(", "),
      href: "#skills",
    })),
    ...portfolio.education.map((item) => ({
      kind: "education",
      title: item.title,
      sub: item.institution,
      href: "#education",
    })),
    {
      kind: "action",
      title: "Email Jaswanth",
      sub: email?.value ?? "",
      href: email?.href ?? "#contact",
      external: true,
    },
    {
      kind: "action",
      // Unaccented on purpose: "résumé" would never match a typed "resume".
      title: "Download resume PDF",
      sub: "Experience, skills, certifications, and quantified outcomes",
      href: "#resume",
    },
    {
      kind: "action",
      title: "Open GitHub profile",
      sub: github?.value ?? "",
      href: github?.href ?? "#contact",
      external: true,
    },
  ];
}

/** Case-insensitive substring match across title, subtitle and kind. */
export function filterSearchIndex(index, query, limit = 8) {
  const needle = query.trim().toLowerCase();

  if (!needle) return index.slice(0, limit);

  return index
    .filter((row) => `${row.title} ${row.sub} ${row.kind}`.toLowerCase().includes(needle))
    .slice(0, limit);
}

/**
 * Structural guard for the scripted console: every citation's `ref` must still
 * resolve to something in the data file. Catches renamed or deleted entities —
 * it does NOT check the numbers inside the answer prose, which stay a manual
 * review whenever a metric changes.
 */
export function assertConsoleCitations() {
  const known = new Set([
    ...portfolio.projects.map((project) => project.title),
    ...portfolio.experience.flatMap((item) => [item.company, item.role]),
    ...portfolio.certifications.map((certification) => certification.name),
  ]);

  const unresolved = portfolio.console.flatMap((entry) =>
    entry.cites.filter((cite) => !known.has(cite.ref)).map((cite) => cite.ref),
  );

  if (unresolved.length) {
    console.warn(
      `[console] ${unresolved.length} citation ref(s) no longer resolve against portfolio.js:`,
      unresolved,
    );
  }

  return unresolved;
}

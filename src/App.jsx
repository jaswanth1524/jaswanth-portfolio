import {
  Award,
  BarChart3,
  Brain,
  Cloud,
  Database,
  Download,
  FileText,
  GraduationCap,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";
import CertificationCard from "./components/CertificationCard.jsx";
import ContactCard from "./components/ContactCard.jsx";
import DataSystemVisual from "./components/DataSystemVisual.jsx";
import ExperienceItem from "./components/ExperienceItem.jsx";
import MetricCard from "./components/MetricCard.jsx";
import Pill from "./components/Pill.jsx";
import ProjectCard from "./components/ProjectCard.jsx";
import Section from "./components/Section.jsx";
import SkillGroup from "./components/SkillGroup.jsx";
import { portfolio } from "./data/portfolio.js";

const navItems = [
  ["About", "about"],
  ["Skills", "skills"],
  ["Certifications", "certifications"],
  ["Experience", "experience"],
  ["Projects", "projects"],
  ["Education", "education"],
  ["Resume", "resume"],
  ["Contact", "contact"],
];

const skillIcons = [Brain, Database, BarChart3, Cloud];

function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-moss/10 bg-pearl/90 backdrop-blur">
      <nav
        className="mx-auto flex min-h-16 w-full max-w-6xl items-center justify-between px-5 sm:px-6 lg:px-8"
        aria-label="Primary navigation"
      >
        <a href="#home" className="text-base font-semibold text-ink">
          Jaswanth Mithireddy
        </a>
        <div className="hidden items-center gap-5 lg:flex">
          {navItems.map(([label, id]) => (
            <a
              key={id}
              href={`#${id}`}
              className="text-sm font-medium text-graphite transition hover:text-moss"
            >
              {label}
            </a>
          ))}
        </div>
        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-md border border-moss/15 text-ink lg:hidden"
          onClick={() => setIsOpen((current) => !current)}
          aria-label="Toggle navigation"
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>
      {isOpen ? (
        <div className="border-t border-moss/10 bg-pearl px-5 py-4 lg:hidden">
          <div className="mx-auto grid max-w-6xl gap-3">
            {navItems.map(([label, id]) => (
              <a
                key={id}
                href={`#${id}`}
                className="rounded-md px-2 py-2 text-sm font-medium text-graphite hover:bg-linen hover:text-moss"
                onClick={closeMenu}
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="hero-surface overflow-hidden border-b border-moss/10">
      <div className="mx-auto grid min-h-[76vh] w-full max-w-6xl items-center gap-10 px-5 py-14 sm:px-6 sm:py-16 lg:grid-cols-[1.04fr_0.96fr] lg:px-8">
        <div className="max-w-3xl">
          <div className="mb-5 flex flex-wrap gap-2">
            {portfolio.roles.map((role) => (
              <Pill key={role} variant={role === "AI Engineer" ? "dark" : "default"}>
                {role}
              </Pill>
            ))}
          </div>
          <h1 className="text-4xl font-semibold leading-tight text-ink sm:text-6xl">
            {portfolio.owner}
          </h1>
          <p className="mt-3 text-sm font-semibold uppercase text-moss">
            {portfolio.location}
          </p>
          <p className="mt-5 max-w-2xl text-xl leading-8 text-graphite">
            {portfolio.headline}
          </p>
          <p className="mt-5 max-w-2xl leading-7 text-graphite">
            {portfolio.summary}
          </p>
          <ul className="mt-6 grid max-w-2xl gap-3 text-sm font-medium text-graphite sm:grid-cols-3">
            {portfolio.heroHighlights.map((highlight) => (
              <li key={highlight} className="flex items-start gap-2">
                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-clay" />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#projects"
              className="inline-flex min-h-12 items-center justify-center rounded-md bg-pine px-5 text-sm font-semibold text-white transition hover:bg-moss focus:outline-none focus:ring-2 focus:ring-moss focus:ring-offset-2"
            >
              View Projects
            </a>
            <a
              href="#resume"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-moss/20 bg-white px-5 text-sm font-semibold text-ink transition hover:border-moss/50 hover:text-moss focus:outline-none focus:ring-2 focus:ring-moss focus:ring-offset-2"
            >
              <Download aria-hidden="true" size={18} />
              Resume Download
            </a>
          </div>
        </div>
        <DataSystemVisual />
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <Section id="about" eyebrow="About" title="Production-minded data and AI work">
      <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="grid gap-5 text-lg leading-8 text-graphite">
          {portfolio.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
          {portfolio.metrics.map((metric) => (
            <MetricCard key={metric.label} {...metric} />
          ))}
        </div>
      </div>
    </Section>
  );
}

function SkillsSection() {
  return (
    <Section id="skills" eyebrow="Technical Skills" title="Tools for reliable data products">
      <div className="grid gap-5 md:grid-cols-2">
        {portfolio.skills.map((group, index) => (
          <SkillGroup
            key={group.title}
            title={group.title}
            items={group.items}
            icon={skillIcons[index % skillIcons.length]}
          />
        ))}
      </div>
    </Section>
  );
}

function CertificationsSection() {
  return (
    <Section
      id="certifications"
      eyebrow="Certifications"
      title="Cloud, lakehouse, and AI credentials"
      className="bg-linen/70"
    >
      <div className="grid gap-5 md:grid-cols-3">
        {portfolio.certifications.map((certification) => (
          <CertificationCard key={certification.name} certification={certification} />
        ))}
      </div>
    </Section>
  );
}

function ExperienceSection() {
  return (
    <Section id="experience" eyebrow="Work Experience" title="Experience across the data stack">
      <div className="grid gap-5">
        {portfolio.experience.map((item) => (
          <ExperienceItem key={item.role} item={item} />
        ))}
      </div>
    </Section>
  );
}

function ProjectsSection() {
  return (
    <Section id="projects" eyebrow="Projects" title="Selected portfolio work" className="bg-linen/70">
      <div className="grid gap-5 md:grid-cols-2">
        {portfolio.projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </Section>
  );
}

function EducationSection() {
  return (
    <Section id="education" eyebrow="Education" title="Academic and technical foundation">
      <div className="grid gap-5 md:grid-cols-2">
        {portfolio.education.map((item) => (
          <article
            key={item.title}
            className="rounded-lg border border-moss/15 bg-white p-6 shadow-soft"
          >
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-md bg-linen text-moss">
              <GraduationCap aria-hidden="true" size={22} strokeWidth={2} />
            </div>
            <p className="text-sm font-semibold text-moss">{item.institution}</p>
            <h3 className="mt-2 text-xl font-semibold text-ink">{item.title}</h3>
            <ul className="mt-4 grid gap-2 text-sm leading-6 text-graphite">
              {item.details.map((detail) => (
                <li key={detail}>- {detail}</li>
              ))}
            </ul>
          </article>
        ))}
        {portfolio.honors.map((honor) => (
          <article
            key={honor.title}
            className="rounded-lg border border-moss/15 bg-white p-6 shadow-soft"
          >
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-md bg-linen text-clay">
              <Award aria-hidden="true" size={22} strokeWidth={2} />
            </div>
            <p className="text-sm font-semibold text-moss">{honor.issuer}</p>
            <h3 className="mt-2 text-xl font-semibold text-ink">{honor.title}</h3>
            <p className="mt-4 text-sm leading-6 text-graphite">{honor.detail}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}

function ResumeSection() {
  const resumeUrl = `${import.meta.env.BASE_URL}${portfolio.resume.fileName}`;

  return (
    <Section id="resume" eyebrow="Resume Download" title="Resume summary">
      <div className="rounded-lg border border-moss/15 bg-pine p-6 text-pearl shadow-soft sm:p-8">
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-md bg-white/10 text-white">
              <FileText aria-hidden="true" size={24} strokeWidth={2} />
            </div>
            <h3 className="text-2xl font-semibold">{portfolio.resume.label}</h3>
            <p className="mt-3 max-w-2xl leading-7 text-pearl/85">
              {portfolio.resume.description}
            </p>
          </div>
          <a
            href={resumeUrl}
            download
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-white px-5 text-sm font-semibold text-pine transition hover:bg-linen focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-pine"
          >
            <Download aria-hidden="true" size={18} />
            Download
          </a>
        </div>
      </div>
    </Section>
  );
}

function ContactSection() {
  return (
    <Section id="contact" eyebrow="Contact" title={portfolio.contact.heading} className="bg-linen/70">
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <p className="max-w-2xl text-lg leading-8 text-graphite">{portfolio.contact.body}</p>
        <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
          {portfolio.contact.links.map((link) => (
            <ContactCard key={link.label} link={link} />
          ))}
        </div>
      </div>
    </Section>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-pearl text-ink">
      <Header />
      <main>
        <Hero />
        <AboutSection />
        <SkillsSection />
        <CertificationsSection />
        <ExperienceSection />
        <ProjectsSection />
        <EducationSection />
        <ResumeSection />
        <ContactSection />
      </main>
      <footer className="border-t border-moss/10 bg-pearl py-8">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-5 text-sm text-graphite sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>Copyright {new Date().getFullYear()} {portfolio.owner}</p>
          <p>Data Science | Data Engineering | AI Engineering</p>
        </div>
      </footer>
    </div>
  );
}

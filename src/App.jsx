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
  Moon,
  Sun,
  X,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import AnimatedNumber from "./components/AnimatedNumber.jsx";
import AvailabilityBadge from "./components/AvailabilityBadge.jsx";
import BackToTop from "./components/BackToTop.jsx";
import CertificationCard from "./components/CertificationCard.jsx";
import ContactCard from "./components/ContactCard.jsx";
import DataSystemVisual from "./components/DataSystemVisual.jsx";
import ExperienceItem from "./components/ExperienceItem.jsx";
import MetricCard from "./components/MetricCard.jsx";
import Pill from "./components/Pill.jsx";
import ProjectCard from "./components/ProjectCard.jsx";
import RotatingText from "./components/RotatingText.jsx";
import ScrollProgress from "./components/ScrollProgress.jsx";
import Section from "./components/Section.jsx";
import SkillGroup from "./components/SkillGroup.jsx";
import TechMarquee from "./components/TechMarquee.jsx";
import TiltCard from "./components/TiltCard.jsx";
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

const staggerContainer = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 14 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: "easeOut" },
  },
};

function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [isDark, setIsDark] = useState(false);
  const manualActiveUntil = useRef(0);

  useEffect(() => {
    const stored = localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const dark = stored ? stored === "dark" : prefersDark;
    document.documentElement.classList.toggle("dark", dark);
    setIsDark(dark);
  }, []);

  const toggleTheme = () => {
    const next = !isDark;
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
    setIsDark(next);
  };

  useEffect(() => {
    const sectionIds = navItems.map(([, id]) => id);
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    let frameId = 0;

    const setFromHash = () => {
      const hash = window.location.hash.replace("#", "");
      if (sectionIds.includes(hash)) {
        manualActiveUntil.current = performance.now() + 900;
        setActiveSection(hash);
      }
    };

    const updateActiveFromScroll = () => {
      frameId = 0;

      if (performance.now() < manualActiveUntil.current) {
        return;
      }

      const activationLine = window.innerHeight * 0.28;
      let current = sections[0];

      for (const section of sections) {
        if (section.getBoundingClientRect().top <= activationLine) {
          current = section;
        }
      }

      if (current?.id) {
        setActiveSection((previous) => (previous === current.id ? previous : current.id));
      }
    };

    const requestActiveUpdate = () => {
      if (!frameId) {
        frameId = window.requestAnimationFrame(updateActiveFromScroll);
      }
    };

    setFromHash();
    requestActiveUpdate();

    window.addEventListener("scroll", requestActiveUpdate, { passive: true });
    window.addEventListener("resize", requestActiveUpdate);
    window.addEventListener("hashchange", setFromHash);

    return () => {
      if (frameId) {
        window.cancelAnimationFrame(frameId);
      }
      window.removeEventListener("scroll", requestActiveUpdate);
      window.removeEventListener("resize", requestActiveUpdate);
      window.removeEventListener("hashchange", setFromHash);
    };
  }, []);

  const closeMenu = () => setIsOpen(false);

  const handleNavClick = (id) => {
    manualActiveUntil.current = performance.now() + 900;
    setActiveSection(id);
    closeMenu();
  };

  const navLinkClass = (id, isMobile = false) => {
    const isActive = activeSection === id;
    const base = isMobile
      ? "rounded-md px-3 py-2 text-sm font-semibold transition"
      : "rounded-full px-3 py-2 text-sm font-semibold transition";

    return isActive
      ? `${base} border border-clay/25 bg-clay/12 text-clay shadow-sm`
      : `${base} text-graphite hover:bg-clay/10 hover:text-clay`;
  };

  return (
    <header className="sticky top-0 z-50 border-b border-moss/10 bg-pearl/92 backdrop-blur">
      <nav
        className="mx-auto flex min-h-16 w-full max-w-7xl items-center justify-between px-5 sm:px-6 lg:px-8"
        aria-label="Primary navigation"
      >
        <a href="#home" className="text-base font-semibold text-ink">
          Jaswanth Mithireddy
        </a>
        <div className="hidden max-w-[calc(100%-16rem)] items-center gap-1 overflow-x-auto rounded-full border border-moss/10 bg-surface/70 p-1 shadow-sm xl:flex">
          {navItems.map(([label, id]) => (
            <a
              key={id}
              href={`#${id}`}
              className={navLinkClass(id)}
              aria-current={activeSection === id ? "page" : undefined}
              onClick={() => handleNavClick(id)}
            >
              {label}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-md border border-moss/15 text-ink transition hover:border-moss/35 hover:text-moss"
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-md border border-moss/15 text-ink xl:hidden"
            onClick={() => setIsOpen((current) => !current)}
            aria-label="Toggle navigation"
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>
      {isOpen ? (
        <div className="border-t border-moss/10 bg-pearl px-5 py-4 shadow-soft xl:hidden">
          <div className="mx-auto grid max-w-7xl gap-2">
            {navItems.map(([label, id]) => (
              <a
                key={id}
                href={`#${id}`}
                className={navLinkClass(id, true)}
                aria-current={activeSection === id ? "page" : undefined}
                onClick={() => handleNavClick(id)}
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
      <div className="mx-auto grid min-h-[78vh] w-full max-w-7xl items-center gap-10 px-5 py-12 sm:px-6 sm:py-16 lg:grid-cols-[0.95fr_1.05fr] lg:px-8 lg:py-20">
        <motion.div
          className="max-w-3xl"
          variants={staggerContainer}
          initial="hidden"
          animate="show"
        >
          <motion.div variants={fadeUp} className="mb-5 flex flex-wrap items-center gap-2">
            {portfolio.roles.map((role) => (
              <Pill key={role} variant={role === "AI Engineer" ? "dark" : "default"}>
                {role}
              </Pill>
            ))}
            <AvailabilityBadge availability={portfolio.contact.availability} />
          </motion.div>
          <motion.h1
            variants={fadeUp}
            className="max-w-2xl font-display text-4xl font-semibold leading-[1.02] tracking-tight text-ink sm:text-6xl lg:text-7xl"
          >
            {portfolio.owner}
          </motion.h1>
          <motion.p variants={fadeUp} className="mt-3 text-sm font-semibold uppercase text-moss">
            {portfolio.location} · <RotatingText items={portfolio.roles} />
          </motion.p>
          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-2xl text-xl leading-8 text-graphite sm:text-2xl sm:leading-9"
          >
            {portfolio.headline}
          </motion.p>
          <motion.p
            variants={fadeUp}
            className="mt-5 max-w-2xl leading-7 text-graphite sm:text-lg sm:leading-8"
          >
            {portfolio.summary}
          </motion.p>
          <motion.ul
            variants={fadeUp}
            className="mt-6 grid max-w-2xl gap-3 text-sm font-medium text-graphite md:grid-cols-3"
          >
            {portfolio.heroHighlights.map((highlight) => (
              <li
                key={highlight}
                className="flex min-h-16 items-start gap-3 rounded-lg border border-moss/10 bg-surface/75 p-3 shadow-sm backdrop-blur"
              >
                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-clay" />
                <span>{highlight}</span>
              </li>
            ))}
          </motion.ul>
          <motion.div variants={fadeUp} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#projects"
              className="inline-flex min-h-12 items-center justify-center rounded-md bg-pine px-6 text-sm font-semibold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-moss focus:outline-none focus:ring-2 focus:ring-moss focus:ring-offset-2"
            >
              View Projects
            </a>
            <a
              href="#resume"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-moss/20 bg-surface px-6 text-sm font-semibold text-ink shadow-sm transition hover:-translate-y-0.5 hover:border-moss/50 hover:text-moss focus:outline-none focus:ring-2 focus:ring-moss focus:ring-offset-2"
            >
              <Download aria-hidden="true" size={18} />
              Resume Download
            </a>
          </motion.div>
          <motion.div
            variants={fadeUp}
            className="mt-8 grid max-w-2xl overflow-hidden rounded-lg border border-moss/15 bg-surface/80 shadow-sm backdrop-blur md:grid-cols-3"
          >
            {portfolio.metrics.map((metric) => (
              <div
                key={metric.label}
                className="border-b border-moss/10 p-4 last:border-b-0 md:border-b-0 md:border-r md:last:border-r-0"
              >
                <AnimatedNumber value={metric.value} className="text-2xl font-semibold text-pine" />
                <p className="mt-1 text-xs font-semibold uppercase leading-5 text-graphite">
                  {metric.label}
                </p>
              </div>
            ))}
          </motion.div>
        </motion.div>
        <motion.div
          className="lg:pl-4"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: "easeOut", delay: 0.25 }}
        >
          <DataSystemVisual />
        </motion.div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <Section id="about" eyebrow="About" title="Production-minded data and AI work">
      <div className="grid gap-8 xl:grid-cols-[1.15fr_0.85fr]">
        <div className="grid max-w-[65ch] gap-5 text-lg leading-8 text-graphite">
          {portfolio.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <motion.div
          className="grid gap-4 sm:grid-cols-3 xl:grid-cols-1"
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          {portfolio.metrics.map((metric) => (
            <motion.div key={metric.label} variants={fadeUp}>
              <MetricCard {...metric} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </Section>
  );
}

function SkillsSection() {
  return (
    <Section id="skills" eyebrow="Technical Skills" title="Tools for reliable data products">
      <motion.div
        className="grid gap-5 lg:grid-cols-2"
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
      >
        {portfolio.skills.map((group, index) => (
          <motion.div key={group.title} variants={fadeUp}>
            <SkillGroup
              title={group.title}
              items={group.items}
              icon={skillIcons[index % skillIcons.length]}
            />
          </motion.div>
        ))}
      </motion.div>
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
      <motion.div
        className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3"
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
      >
        {portfolio.certifications.map((certification) => (
          <motion.div key={certification.name} variants={fadeUp}>
            <TiltCard className="h-full">
              <CertificationCard certification={certification} />
            </TiltCard>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}

function ExperienceSection() {
  return (
    <Section id="experience" eyebrow="Work Experience" title="Experience across the data stack">
      <motion.div
        className="grid gap-10"
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
      >
        {portfolio.experience.map((item, index) => (
          <motion.div
            key={item.role}
            variants={fadeUp}
            className="relative grid grid-cols-[1.5rem_1fr] gap-4 sm:grid-cols-[2rem_1fr] sm:gap-6"
          >
            <div className="relative flex justify-center">
              <span className="absolute top-1.5 h-3 w-3 rounded-full border-2 border-clay bg-surface" />
              {index < portfolio.experience.length - 1 ? (
                <span
                  className="absolute left-1/2 top-5 w-px -translate-x-1/2 bg-moss/20"
                  style={{ height: "calc(100% + 2.5rem)" }}
                  aria-hidden="true"
                />
              ) : null}
            </div>
            <ExperienceItem item={item} />
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}

function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState("All");

  const stackTags = useMemo(
    () => [...new Set(portfolio.projects.flatMap((project) => project.stack))].sort(),
    [],
  );

  const filteredProjects =
    activeFilter === "All"
      ? portfolio.projects
      : portfolio.projects.filter((project) => project.stack.includes(activeFilter));

  return (
    <Section id="projects" eyebrow="Projects" title="Selected portfolio work" className="bg-linen/70">
      <div className="mb-6 flex flex-wrap gap-2">
        <Pill onClick={() => setActiveFilter("All")} isActive={activeFilter === "All"}>
          All
        </Pill>
        {stackTags.map((tag) => (
          <Pill key={tag} onClick={() => setActiveFilter(tag)} isActive={activeFilter === tag}>
            {tag}
          </Pill>
        ))}
      </div>
      <motion.div
        key={activeFilter}
        className="grid gap-5 lg:grid-cols-2 2xl:grid-cols-3"
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
      >
        {filteredProjects.map((project) => (
          <motion.div key={project.title} variants={fadeUp}>
            <TiltCard className="h-full">
              <ProjectCard project={project} />
            </TiltCard>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}

function EducationSection() {
  return (
    <Section id="education" eyebrow="Education" title="Academic and technical foundation">
      <motion.div
        className="grid gap-5 md:grid-cols-2"
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
      >
        {portfolio.education.map((item) => (
          <motion.article
            key={item.title}
            variants={fadeUp}
            className="rounded-lg border border-moss/15 bg-surface p-6 shadow-soft"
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
          </motion.article>
        ))}
        {portfolio.honors.map((honor) => (
          <motion.article
            key={honor.title}
            variants={fadeUp}
            className="rounded-lg border border-moss/15 bg-surface p-6 shadow-soft"
          >
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-md bg-linen text-clay">
              <Award aria-hidden="true" size={22} strokeWidth={2} />
            </div>
            <p className="text-sm font-semibold text-moss">{honor.issuer}</p>
            <h3 className="mt-2 text-xl font-semibold text-ink">{honor.title}</h3>
            <p className="mt-4 text-sm leading-6 text-graphite">{honor.detail}</p>
          </motion.article>
        ))}
      </motion.div>
    </Section>
  );
}

function ResumeSection() {
  const resumeUrl = `${import.meta.env.BASE_URL}${portfolio.resume.fileName}`;

  return (
    <Section id="resume" eyebrow="Resume Download" title="Resume summary">
      <div className="rounded-lg border border-moss/15 bg-pine p-6 text-white shadow-soft sm:p-8">
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-md bg-white/10 text-white">
              <FileText aria-hidden="true" size={24} strokeWidth={2} />
            </div>
            <h3 className="text-2xl font-semibold">{portfolio.resume.label}</h3>
            <p className="mt-3 max-w-2xl leading-7 text-white/85">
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
        <div className="max-w-2xl">
          <AvailabilityBadge availability={portfolio.contact.availability} className="mb-4" />
          <p className="text-lg leading-8 text-graphite">{portfolio.contact.body}</p>
        </div>
        <motion.div
          className="grid gap-4 md:grid-cols-3 lg:grid-cols-1"
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          {portfolio.contact.links.map((link) => (
            <motion.div key={link.label} variants={fadeUp}>
              <ContactCard link={link} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </Section>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-pearl text-ink">
      <ScrollProgress />
      <Header />
      <main>
        <Hero />
        <AboutSection />
        <SkillsSection />
        <TechMarquee />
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
      <BackToTop />
    </div>
  );
}

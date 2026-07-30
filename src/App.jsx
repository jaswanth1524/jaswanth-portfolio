import { Award, Download, GraduationCap, Menu, Moon, Search, Sun, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import AnimatedNumber from "./components/AnimatedNumber.jsx";
import AvailabilityBadge from "./components/AvailabilityBadge.jsx";
import BackToTop from "./components/BackToTop.jsx";
import CertificationCard from "./components/CertificationCard.jsx";
import CommandPalette from "./components/CommandPalette.jsx";
import ConsoleHero from "./components/ConsoleHero.jsx";
import ContactCard from "./components/ContactCard.jsx";
import ExperienceItem from "./components/ExperienceItem.jsx";
import FilterChip from "./components/FilterChip.jsx";
import MetricCard from "./components/MetricCard.jsx";
import MonoChip from "./components/MonoChip.jsx";
import ProjectCard from "./components/ProjectCard.jsx";
import ScrollProgress from "./components/ScrollProgress.jsx";
import Section from "./components/Section.jsx";
import SkillGroup from "./components/SkillGroup.jsx";
import TechMarquee from "./components/TechMarquee.jsx";
import { assertConsoleCitations } from "./lib/consoleIndex.js";
import { portfolio } from "./data/portfolio.js";

const navItems = [
  ["About", "about"],
  ["Skills", "skills"],
  ["Experience", "experience"],
  ["Projects", "projects"],
  ["Certs", "certifications"],
  ["Education", "education"],
  ["Resume", "resume"],
  ["Contact", "contact"],
];

const initials = portfolio.roles
  .map((role) =>
    role
      .split(" ")
      .map((word) => word[0])
      .join(""),
  )
  .join(" · ");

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

function Header({ onOpenPalette }) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [isDark, setIsDark] = useState(false);
  const manualActiveUntil = useRef(0);

  useEffect(() => {
    // Must agree with the pre-paint script in index.html: light is the default,
    // and only a stored "dark" flips it. Reading prefers-color-scheme here
    // would re-introduce the theme flash that script exists to prevent.
    let stored = null;
    try {
      stored = localStorage.getItem("theme");
    } catch (error) {
      stored = null;
    }
    const dark = stored === "dark";
    document.documentElement.classList.toggle("dark", dark);
    setIsDark(dark);
  }, []);

  const toggleTheme = () => {
    const next = !isDark;
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch (error) {
      /* Preference simply will not persist. */
    }
    setIsDark(next);
  };

  useEffect(() => {
    const sectionIds = navItems.map(([, id]) => id);
    const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);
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

      const activationLine = window.innerHeight * 0.3;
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

  const handleNavClick = (id) => {
    manualActiveUntil.current = performance.now() + 900;
    setActiveSection(id);
    setIsOpen(false);
  };

  const iconButtonClass =
    "flex h-[38px] w-[38px] items-center justify-center rounded-lg border border-moss/[0.22] text-ink transition hover:border-moss/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-moss focus-visible:ring-offset-2 focus-visible:ring-offset-pearl";

  return (
    <header className="sticky top-0 z-[60] border-b border-moss/[0.16] bg-pearl/[0.86] backdrop-blur-[12px]">
      <nav
        className="mx-auto flex min-h-[62px] w-full max-w-[1320px] items-center justify-between gap-4 px-[34px] narrow:px-5"
        aria-label="Primary navigation"
      >
        <a href="#home" className="flex shrink-0 items-center gap-2.5">
          <span className="flex h-[27px] w-[27px] items-center justify-center rounded-[7px] bg-gradient-to-br from-moss to-pine font-mono text-[12px] font-bold text-onaccent">
            J
          </span>
          <span className="leading-tight">
            <span className="block text-[14px] font-semibold text-ink">{portfolio.owner}</span>
            <span className="block font-mono text-[11px] font-medium tracking-[0.08em] text-moss">
              {initials}
            </span>
          </span>
        </a>

        <div className="hidden items-center gap-0.5 rounded-full border border-moss/[0.14] bg-panel2/50 p-[3px] wide:flex">
          {navItems.map(([label, id]) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={activeSection === id ? "page" : undefined}
              onClick={() => handleNavClick(id)}
              className={`rounded-full px-[13px] py-[7px] text-[12.5px] font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-moss ${
                activeSection === id ? "bg-moss text-onaccent" : "text-ink/[0.62] hover:text-ink"
              }`}
            >
              {label}
            </a>
          ))}
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onOpenPalette}
            className="flex items-center gap-2.5 rounded-lg border border-moss/[0.22] bg-panel2/70 py-[7px] pl-3 pr-2.5 transition hover:border-moss/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-moss focus-visible:ring-offset-2 focus-visible:ring-offset-pearl"
            aria-label="Search the portfolio"
          >
            <Search aria-hidden="true" className="text-moss" size={13} />
            <span className="hidden text-[12px] text-ink/50 wide:inline">Ask anything</span>
            <kbd className="rounded border border-moss/30 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-moss">
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            className={iconButtonClass}
            onClick={toggleTheme}
            aria-label="Toggle colour theme"
          >
            {isDark ? <Sun size={17} /> : <Moon size={17} />}
          </button>

          <a
            href="#contact"
            onClick={() => handleNavClick("contact")}
            className="hidden min-h-[38px] items-center rounded-lg bg-moss px-[15px] text-[12.5px] font-semibold text-onaccent transition hover:bg-moss2 focus:outline-none focus-visible:ring-2 focus-visible:ring-moss focus-visible:ring-offset-2 focus-visible:ring-offset-pearl wide:inline-flex"
          >
            Get in touch
          </a>

          <button
            type="button"
            className={`${iconButtonClass} wide:hidden`}
            onClick={() => setIsOpen((current) => !current)}
            aria-label="Toggle navigation"
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {isOpen ? (
        <div className="border-t border-moss/[0.14] bg-pearl px-5 py-4 wide:hidden">
          <div className="mx-auto grid max-w-[1320px] gap-1">
            {navItems.map(([label, id]) => (
              <a
                key={id}
                href={`#${id}`}
                aria-current={activeSection === id ? "page" : undefined}
                onClick={() => handleNavClick(id)}
                className={`rounded-md px-3 py-2.5 text-sm font-medium transition ${
                  activeSection === id ? "bg-moss text-onaccent" : "text-ink/[0.72] hover:bg-moss/10"
                }`}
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
  const accent = portfolio.headlineAccent;
  const lead = accent ? portfolio.headline.replace(accent, "").trim() : portfolio.headline;

  return (
    <section id="home" className="hero-surface relative overflow-hidden border-b border-moss/[0.12]">
      <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto grid w-full max-w-[1320px] grid-cols-[0.92fr_1.08fr] items-center gap-[52px] px-[34px] pb-[68px] pt-[74px] stack:grid-cols-1 stack:gap-[38px] narrow:px-5 narrow:pb-[52px] narrow:pt-[52px]">
        <motion.div variants={staggerContainer} initial="hidden" animate="show">
          <motion.div variants={fadeUp} className="mb-5 flex flex-wrap items-center gap-3">
            <p className="border-l-2 border-clay pl-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-moss">
              {portfolio.heroEyebrow}
            </p>
            <AvailabilityBadge availability={portfolio.contact.availability} />
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="font-display text-[66px] font-semibold leading-none tracking-[-0.032em] text-ink stack:text-[48px] narrow:text-[38px]"
          >
            {lead} <span className="text-moss">{accent}</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-[54ch] text-[17px] leading-[30px] text-muted2"
          >
            {portfolio.heroSub}
          </motion.p>

          <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="inline-flex min-h-11 items-center rounded-lg bg-moss px-6 text-[13px] font-semibold text-onaccent transition hover:bg-moss2 focus:outline-none focus-visible:ring-2 focus-visible:ring-moss focus-visible:ring-offset-2 focus-visible:ring-offset-pearl"
            >
              View projects
            </a>
            <a
              href="#resume"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-moss/25 px-6 text-[13px] font-semibold text-ink transition hover:border-moss/50 hover:text-moss focus:outline-none focus-visible:ring-2 focus-visible:ring-moss focus-visible:ring-offset-2 focus-visible:ring-offset-pearl"
            >
              <Download aria-hidden="true" size={16} />
              Resume
            </a>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="mt-9 grid grid-cols-3 overflow-hidden rounded-[11px] border border-moss/[0.18] bg-surface/80 backdrop-blur narrow:grid-cols-1"
          >
            {portfolio.heroMetrics.map((metric) => (
              <div
                key={metric.label}
                className="border-r border-moss/[0.14] px-4 py-3.5 last:border-r-0 narrow:border-b narrow:border-r-0 narrow:last:border-b-0"
              >
                <AnimatedNumber
                  value={metric.value}
                  className="font-display text-[26px] font-semibold text-ink"
                />
                <p className="mt-1 font-mono text-[10.5px] font-medium uppercase tracking-[0.06em] text-muted2">
                  {metric.label}
                </p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: "easeOut", delay: 0.2 }}
        >
          <ConsoleHero />
        </motion.div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <Section
      id="about"
      step="01"
      eyebrow="about"
      title="Most teams have data. Few have answers they trust."
    >
      <div className="grid gap-[34px] stack:grid-cols-1 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <div className="grid max-w-[65ch] gap-5 text-[17px] leading-[31px] text-muted2">
            <p className="text-graphite">{portfolio.summary}</p>
            {portfolio.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            {portfolio.heroHighlights.map((highlight) => (
              <MonoChip key={highlight} tone="quiet">
                {highlight}
              </MonoChip>
            ))}
          </div>
        </div>
        <motion.div
          className="grid gap-4"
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
  const columnCount = portfolio.skills.reduce((total, group) => total + group.items.length, 0);

  return (
    <Section
      id="skills"
      step="02"
      eyebrow="capability schema"
      title="Tools for reliable data products"
      counter={`${portfolio.skills.length} domains · ${columnCount} columns`}
      className="bg-linen"
    >
      <motion.div
        className="grid gap-4 stack:grid-cols-1 lg:grid-cols-2"
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
      >
        {portfolio.skills.map((group, index) => (
          <motion.div key={group.title} variants={fadeUp}>
            <SkillGroup title={group.title} items={group.items} position={index + 1} />
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}

function ExperienceSection() {
  return (
    <Section
      id="experience"
      step="03"
      eyebrow="run log"
      title="Experience across the data stack"
      counter={`${portfolio.experience.length} runs · all succeeded`}
    >
      <motion.div
        className="grid gap-4"
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
      >
        {portfolio.experience.map((item) => (
          <motion.div key={`${item.company}-${item.period}`} variants={fadeUp}>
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
    <Section
      id="projects"
      step="04"
      eyebrow="result set"
      title="Selected portfolio work"
      counter={`${filteredProjects.length} rows returned`}
      className="bg-linen"
    >
      <div className="mb-[26px] flex flex-wrap items-center gap-[7px]">
        <span className="mr-1 font-mono text-[11px] font-medium text-muted3">WHERE stack ⊇</span>
        <FilterChip isActive={activeFilter === "All"} onClick={() => setActiveFilter("All")}>
          All
        </FilterChip>
        {stackTags.map((tag) => (
          <FilterChip
            key={tag}
            isActive={activeFilter === tag}
            onClick={() => setActiveFilter(tag)}
          >
            {tag}
          </FilterChip>
        ))}
      </div>
      <motion.div
        key={activeFilter}
        className="grid grid-cols-3 gap-4 stack:grid-cols-2 narrow:grid-cols-1"
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
      >
        {filteredProjects.map((project) => (
          <motion.div key={project.title} variants={fadeUp}>
            <ProjectCard project={project} />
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
      step="05"
      eyebrow="credentials"
      title="Cloud, lakehouse, and AI credentials"
      counter={`${portfolio.certifications.length} verified`}
    >
      <motion.div
        className="grid grid-cols-3 gap-4 stack:grid-cols-2 narrow:grid-cols-1"
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
      >
        {portfolio.certifications.map((certification) => (
          <motion.div key={certification.name} variants={fadeUp}>
            <CertificationCard certification={certification} />
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}

function EducationSection() {
  return (
    <Section
      id="education"
      step="06"
      eyebrow="foundation"
      title="Academic and technical foundation"
      className="bg-linen"
    >
      <motion.div
        className="grid gap-4 stack:grid-cols-1 md:grid-cols-2"
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
      >
        {portfolio.education.map((item) => (
          <motion.article
            key={item.title}
            variants={fadeUp}
            className="rounded-[11px] border border-moss/[0.18] bg-surface p-[21px] transition duration-200 hover:-translate-y-1 hover:border-moss/50 hover:shadow-hover"
          >
            <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-md bg-moss/[0.1] text-moss">
              <GraduationCap aria-hidden="true" size={20} strokeWidth={2} />
            </span>
            <p className="font-mono text-[10.5px] font-medium uppercase tracking-[0.1em] text-muted3">
              {item.institution}
            </p>
            <h3 className="mt-2 font-display text-[21px] font-semibold tracking-[-0.02em] text-ink">
              {item.title}
            </h3>
            <ul className="mt-4 grid gap-2.5">
              {item.details.map((detail) => (
                <li key={detail} className="flex gap-[11px] text-[13.5px] leading-[22px] text-muted2">
                  <span
                    className="mt-2 h-[5px] w-[5px] shrink-0 rounded-full bg-moss"
                    aria-hidden="true"
                  />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </motion.article>
        ))}
        {portfolio.honors.map((honor) => (
          <motion.article
            key={honor.title}
            variants={fadeUp}
            className="rounded-[11px] border border-clay/[0.28] bg-gradient-to-br from-warm to-surface p-[21px] transition duration-200 hover:-translate-y-1 hover:border-clay/50 hover:shadow-hover"
          >
            <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-md bg-clay/[0.12] text-clay">
              <Award aria-hidden="true" size={20} strokeWidth={2} />
            </span>
            <p className="font-mono text-[10.5px] font-medium uppercase tracking-[0.1em] text-muted3">
              {honor.issuer}
            </p>
            <h3 className="mt-2 font-display text-[21px] font-semibold tracking-[-0.02em] text-ink">
              {honor.title}
            </h3>
            <p className="mt-4 text-[13.5px] leading-[22px] text-muted2">{honor.detail}</p>
          </motion.article>
        ))}
      </motion.div>
    </Section>
  );
}

function ResumeSection() {
  const resumeUrl = `${import.meta.env.BASE_URL}${portfolio.resume.fileName}`;

  return (
    <Section id="resume" step="07" eyebrow="export" title="Download the résumé">
      {/*
        Deliberately exempt from theming: pinned light text on pine in both
        modes keeps the primary call to action at full contrast.
      */}
      <div className="relative overflow-hidden rounded-[13px] border border-moss/25 bg-[linear-gradient(120deg,#12362f,#1b4940_68%)] p-[26px] sm:p-8">
        <span
          className="card-sweep pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 bg-[linear-gradient(100deg,transparent,rgba(255,255,255,0.07),transparent)]"
          aria-hidden="true"
        />
        <div className="relative grid gap-6 stack:grid-cols-1 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <h3 className="font-display text-[30px] font-semibold tracking-[-0.025em] text-[#eaf2ee]">
              {portfolio.resume.label}
            </h3>
            <p className="mt-3 max-w-2xl text-[15px] leading-[26px] text-white/[0.82]">
              {portfolio.resume.description}
            </p>
          </div>
          <a
            href={resumeUrl}
            download
            className="inline-flex min-h-11 items-center justify-center gap-2 justify-self-start rounded-lg bg-[#eaf2ee] px-5 text-[13px] font-semibold text-[#12362f] transition hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#12362f]"
          >
            <Download aria-hidden="true" size={16} />
            Download PDF
          </a>
        </div>
      </div>
    </Section>
  );
}

function ContactSection() {
  return (
    <Section id="contact" step="08" eyebrow="connect" title={portfolio.contact.heading}>
      <div className="grid gap-8 stack:grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div className="max-w-2xl">
          <AvailabilityBadge availability={portfolio.contact.availability} className="mb-4" />
          <p className="text-[16px] leading-[29px] text-muted2">{portfolio.contact.body}</p>
        </div>
        <motion.div
          className="grid gap-4"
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
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPaletteOpen((current) => !current);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (import.meta.env.DEV) assertConsoleCitations();
  }, []);

  return (
    <div className="min-h-screen bg-pearl text-ink">
      <ScrollProgress />
      <Header onOpenPalette={() => setPaletteOpen(true)} />
      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
      <main>
        <Hero />
        <TechMarquee />
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection />
        <CertificationsSection />
        <EducationSection />
        <ResumeSection />
        <ContactSection />
      </main>
      <footer className="bg-pearl py-8">
        <div className="mx-auto flex w-full max-w-[1320px] items-center justify-between gap-2 px-[34px] font-mono text-[12px] text-muted3 narrow:flex-col narrow:items-start narrow:px-5">
          <p>© {new Date().getFullYear()} {portfolio.owner}</p>
          <p>Data Science · Data Engineering · AI Engineering</p>
        </div>
      </footer>
      <BackToTop />
    </div>
  );
}

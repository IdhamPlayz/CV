import React, { useEffect, useMemo, useState } from 'react';
import {
  AnimatePresence,
  motion,
  MotionConfig,
  useScroll,
  useSpring,
} from 'motion/react';
import {
  ArrowUpRight,
  BarChart3,
  Check,
  Code2,
  Copy,
  Download,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Moon,
  Network,
  Phone,
  Search,
  Sun,
  Users,
  X,
} from 'lucide-react';
import {
  COMPETENCIES,
  EDUCATION_AND_ORGS,
  HERO_COUNTERS,
  Language,
  PROFILE,
  PROJECTS,
  ProjectCategory,
  ProjectItem,
  ROTATING_ROLES,
  TECH_STACK_MARQUEE,
  UI_COPY,
  WORK_EXPERIENCE,
} from './data/portfolioData';
import { AnimatedCounter } from './components/AnimatedCounter';
import { HeroPortraitCard } from './components/HeroPortraitCard';
import { HeroRoleTyper } from './components/HeroRoleTyper';
import { CvPreviewModal, ProjectDetailModal } from './components/Modals';
import { NetworkBackdrop } from './components/NetworkBackdrop';
import { ProjectVisual } from './components/ProjectVisual';
import { TechIcon } from './components/TechIcon';

const SKILL_ICONS: Record<string, React.ReactNode> = {
  'data-bi': <BarChart3 className="h-5 w-5 text-[#3B82F6] dark:text-[#38BDF8]" />,
  tools: <Code2 className="h-5 w-5 text-[#0D9488] dark:text-[#10B981]" />,
  'tech-it': <Network className="h-5 w-5 text-[#3B82F6] dark:text-[#38BDF8]" />,
  'soft-skills': <Users className="h-5 w-5 text-[#0D9488] dark:text-[#10B981]" />,
};

export default function App() {
  const [lang, setLang] = useState<Language>('id');
  const [isDark, setIsDark] = useState<boolean>(true);
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [isCvOpen, setIsCvOpen] = useState(false);
  const [skillQuery, setSkillQuery] = useState('');
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | 'message' | null>(
    null
  );

  const [senderName, setSenderName] = useState('');
  const [messageSubject, setMessageSubject] = useState('');
  const [messageBody, setMessageBody] = useState('');
  const [draftNotice, setDraftNotice] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'all') return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const filteredCompetencies = useMemo(() => {
    const query = skillQuery.trim().toLowerCase();
    if (!query) return COMPETENCIES;
    return COMPETENCIES.map((group) => {
      const titleMatches = group.title[lang].toLowerCase().includes(query);
      const matchingItems = group.items.filter((item) =>
        item.toLowerCase().includes(query)
      );
      if (titleMatches) return group;
      if (matchingItems.length > 0) return { ...group, items: matchingItems };
      return null;
    }).filter((g): g is NonNullable<typeof g> => g !== null);
  }, [skillQuery, lang]);

  const handleCopy = async (text: string, field: 'email' | 'phone' | 'message') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => {
        setCopiedField((prev) => (prev === field ? null : prev));
      }, 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  const handleEmailDraft = (e: React.FormEvent) => {
    e.preventDefault();
    const subject =
      messageSubject.trim() ||
      (lang === 'id'
        ? `Peluang Kolaborasi — ${senderName.trim() || 'HRD / Rekruter'}`
        : `Portfolio Inquiry — ${senderName.trim() || 'Recruiter'}`);
    const bodyLines = [
      senderName.trim() ? `From: ${senderName.trim()}` : '',
      '',
      messageBody.trim() ||
        (lang === 'id'
          ? 'Halo Idham, saya melihat portofolio Anda dan ingin berdiskusi lebih lanjut.'
          : 'Hello Idham, I reviewed your portfolio and would like to connect.'),
    ].filter((line, idx, arr) => !(line === '' && arr[idx - 1] === ''));

    const mailtoUrl = `mailto:${PROFILE.contact.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(bodyLines.join('\n'))}`;
    window.location.href = mailtoUrl;
    setDraftNotice(true);
    setTimeout(() => setDraftNotice(false), 3500);
  };

  const handleCopyMessageDraft = () => {
    const formatted = [
      `To: ${PROFILE.fullName} <${PROFILE.contact.email}>`,
      `Subject: ${messageSubject.trim() || UI_COPY.contact.subjectPlaceholder[lang]}`,
      senderName.trim() ? `From: ${senderName.trim()}` : '',
      '',
      messageBody.trim() || UI_COPY.contact.messagePlaceholder[lang],
    ]
      .filter(Boolean)
      .join('\n');
    handleCopy(formatted, 'message');
    setDraftNotice(true);
    setTimeout(() => setDraftNotice(false), 3500);
  };

  const filterOptions: { key: ProjectCategory; label: string }[] = [
    { key: 'all', label: UI_COPY.projects.filters.all[lang] },
    { key: 'bi', label: UI_COPY.projects.filters.bi[lang] },
    { key: 'ml', label: UI_COPY.projects.filters.ml[lang] },
    { key: 'quant', label: UI_COPY.projects.filters.quant[lang] },
  ];

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#F8FAFC] dark:bg-[#070B14] text-[#0F172A] dark:text-slate-100 transition-colors duration-200">
        {/* Interactive Network Nodes, Grid & Glowing Ambient Orbs Backdrop */}
        <NetworkBackdrop isDark={isDark} />

        {/* Top Scroll Progress Indicator */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX, transformOrigin: '0%' }}
          className="fixed top-0 left-0 right-0 z-50 h-[2.5px] bg-gradient-to-r from-[#3B82F6] via-[#06B6D4] to-[#10B981] pointer-events-none"
        />

        <div className="relative z-10">
          {/* Top Bar Contract: exactly 3 zones separated by gap-8 */}
          <header className="sticky top-0 z-40 border-b border-slate-200/80 dark:border-slate-800/80 bg-[#F8FAFC]/80 dark:bg-[#070B14]/75 backdrop-blur-md">
            <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6">
              {/* Zone 1: Single-line Brand Wordmark */}
              <a
                href="#about"
                className="font-display text-lg font-bold tracking-tight text-[#0F172A] dark:text-white whitespace-nowrap shrink-0"
              >
                {PROFILE.brand}
              </a>

              {/* Zone 2: 5 concise single-line text nav links */}
              <nav
                aria-label="Primary Navigation"
                className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600 dark:text-slate-300"
              >
                <a
                  href="#skills"
                  className="hover:text-[#2563EB] dark:hover:text-[#38BDF8] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
                >
                  {UI_COPY.nav.skills[lang]}
                </a>
                <a
                  href="#projects"
                  className="hover:text-[#2563EB] dark:hover:text-[#38BDF8] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
                >
                  {UI_COPY.nav.projects[lang]}
                </a>
                <a
                  href="#experience"
                  className="hover:text-[#2563EB] dark:hover:text-[#38BDF8] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
                >
                  {UI_COPY.nav.experience[lang]}
                </a>
                <a
                  href="#education"
                  className="hover:text-[#2563EB] dark:hover:text-[#38BDF8] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
                >
                  {UI_COPY.nav.education[lang]}
                </a>
                <a
                  href="#contact"
                  className="hover:text-[#2563EB] dark:hover:text-[#38BDF8] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
                >
                  Contact
                </a>
              </nav>

              {/* Zone 3: 1 primary action */}
              <div className="shrink-0">
                <a
                  href={PROFILE.contact.cvPdfPath}
                  download={PROFILE.contact.cvFilename}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0F172A] dark:bg-[#3B82F6] px-4 py-2 text-xs font-semibold text-white hover:bg-[#2563EB] dark:hover:bg-[#2563EB] transition-colors whitespace-nowrap shrink-0 shadow-sm"
                >
                  <Download className="h-3.5 w-3.5" />
                  {UI_COPY.nav.downloadCv[lang]}
                </a>
              </div>
            </div>
          </header>

          <main>
            {/* Hero Section: 2-Column Split + Full-Width Animated Counters */}
            <section
              id="about"
              className="mx-auto max-w-6xl px-6 pt-10 pb-16 md:pt-14 md:pb-20"
            >
              <div className="grid gap-10 lg:grid-cols-12 lg:items-stretch">
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-col justify-between lg:col-span-7"
                >
                  <div>
                    <p className="font-mono text-xs font-medium text-[#0D9488] dark:text-[#10B981]">
                      {PROFILE.statusText[lang]}
                    </p>
                    <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-[#0F172A] dark:text-white sm:text-5xl text-balance leading-[1.08]">
                      {PROFILE.fullName}
                    </h1>

                    {/* Rotating / Typing Role Animation */}
                    <HeroRoleTyper roles={ROTATING_ROLES} />

                    <p className="mt-4 max-w-[65ch] text-[15px] leading-[1.7] text-slate-600 dark:text-slate-300">
                      {PROFILE.summary[lang]}
                    </p>
                  </div>

                  <div className="mt-8 space-y-5">
                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href="#projects"
                        className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] dark:bg-[#3B82F6] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1D4ED8] dark:hover:bg-[#2563EB] transition-colors whitespace-nowrap shrink-0 shadow-sm"
                      >
                        {UI_COPY.hero.exploreProjects[lang]}
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                      <a
                        href={PROFILE.contact.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg bg-[#0D9488] dark:bg-[#10B981] px-5 py-2.5 text-sm font-semibold text-white dark:text-slate-950 hover:bg-[#0F766E] dark:hover:bg-[#34D399] transition-colors whitespace-nowrap shrink-0 shadow-sm"
                      >
                        <MessageCircle className="h-4 w-4" />
                        {UI_COPY.hero.whatsappCta[lang]}
                      </a>
                      <button
                        type="button"
                        onClick={() => setIsCvOpen(true)}
                        className="inline-flex items-center gap-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white/80 dark:bg-[#0B1120]/80 px-4 py-2.5 text-sm font-semibold text-slate-800 dark:text-slate-100 hover:border-slate-400 dark:hover:border-cyan-500/60 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        {UI_COPY.hero.previewCv[lang]}
                      </button>
                    </div>

                    {/* Hero Toolbar: Language & Theme Switch */}
                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <div
                        className="inline-flex items-center gap-1 rounded-lg bg-slate-200/75 dark:bg-slate-900/90 border border-transparent dark:border-slate-800 p-1"
                        role="group"
                        aria-label="Language Switch"
                      >
                        <button
                          type="button"
                          onClick={() => setLang('id')}
                          className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            lang === 'id'
                              ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm'
                              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                          }`}
                        >
                          ID
                        </button>
                        <button
                          type="button"
                          onClick={() => setLang('en')}
                          className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            lang === 'en'
                              ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm'
                              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                          }`}
                        >
                          EN
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => setIsDark((prev) => !prev)}
                        aria-label={
                          isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'
                        }
                        className="inline-flex items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-[#0B1120]/90 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        {isDark ? (
                          <>
                            <Sun className="h-3.5 w-3.5 text-amber-400" />
                            <span>Light Mode</span>
                          </>
                        ) : (
                          <>
                            <Moon className="h-3.5 w-3.5 text-slate-600" />
                            <span>Dark Mode</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </motion.div>

                <div className="lg:col-span-5">
                  <HeroPortraitCard lang={lang} onPreviewCv={() => setIsCvOpen(true)} />
                </div>
              </div>

              {/* Full-Width Animated Counters Strip Below Hero Split */}
              <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-slate-200 dark:bg-slate-800/80 sm:grid-cols-2 lg:grid-cols-4 shadow-sm">
                {HERO_COUNTERS.map((item, idx) => (
                  <motion.div
                    key={item.sub.en}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.25,
                      delay: 0.08 + idx * 0.05,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="bg-white/95 dark:bg-[#0B1120]/90 p-5 backdrop-blur-sm"
                  >
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {item.label[lang]}
                    </p>
                    <p className="mt-1.5 font-mono text-2xl font-bold tracking-tight text-[#0F172A] dark:text-[#38BDF8]">
                      <AnimatedCounter target={item.target} suffix={item.suffix} />
                    </p>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                      {item.sub[lang]}
                    </p>
                  </motion.div>
                ))}
              </div>
            </section>

            {/* Animated Tech Stack Ribbon Divider */}
            <div
              aria-label="Core Technical Stack"
              className="overflow-hidden border-y border-slate-200/80 dark:border-slate-800/80 bg-white/75 dark:bg-[#0B1120]/70 py-3.5 backdrop-blur-sm"
            >
              <div className="flex w-max animate-marquee items-center">
                {[...TECH_STACK_MARQUEE, ...TECH_STACK_MARQUEE].map((tech, idx) => (
                  <span
                    key={`${tech}-${idx}`}
                    className="inline-flex items-center font-mono text-xs font-medium text-slate-600 dark:text-slate-300 whitespace-nowrap"
                  >
                    <span className="inline-flex items-center gap-2 px-4 hover:text-[#2563EB] dark:hover:text-[#38BDF8] transition-colors">
                      <TechIcon name={tech} className="h-3.5 w-3.5 shrink-0" />
                      <span>{tech}</span>
                    </span>
                    <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                      ·
                    </span>
                  </span>
                ))}
              </div>
            </div>

            {/* Projects Section (HRD Primary Screening Focus) */}
            <section id="projects" className="py-16 md:py-20">
              <div className="mx-auto max-w-6xl px-6">
                <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                  <div className="max-w-2xl">
                    <p className="font-mono text-xs font-medium text-[#0D9488] dark:text-[#10B981]">
                      {UI_COPY.projects.kicker[lang]}
                    </p>
                    <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0F172A] dark:text-white text-balance">
                      {UI_COPY.projects.heading[lang]}
                    </h2>
                    <p className="mt-3 text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
                      {UI_COPY.projects.lead[lang]}
                    </p>
                  </div>

                  {/* Interactive Filter Tabs */}
                  <div
                    className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-slate-200/80 dark:bg-[#0B1120] border border-transparent dark:border-slate-800 p-1 self-start md:self-auto"
                    role="tablist"
                    aria-label="Project Categories"
                  >
                    {filterOptions.map((opt) => (
                      <button
                        key={opt.key}
                        type="button"
                        role="tab"
                        aria-selected={activeCategory === opt.key}
                        onClick={() => setActiveCategory(opt.key)}
                        className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          activeCategory === opt.key
                            ? 'bg-white dark:bg-[#3B82F6] text-slate-900 dark:text-white shadow-sm'
                            : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div
                  className={`mt-10 grid gap-6 ${
                    filteredProjects.length === 1
                      ? 'grid-cols-1 max-w-2xl'
                      : 'grid-cols-1 lg:grid-cols-3'
                  }`}
                >
                  <AnimatePresence mode="popLayout">
                    {filteredProjects.map((project, idx) => (
                      <motion.article
                        key={project.id}
                        layout
                        initial={{ opacity: 0, y: 16, scale: 0.98 }}
                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.97 }}
                        viewport={{ once: true, amount: 0.12 }}
                        transition={{
                          duration: 0.25,
                          delay: idx * 0.05,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className="group flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white/90 dark:bg-[#0B1120]/85 p-6 backdrop-blur-sm transition-all duration-200 hover:-translate-y-1 hover:border-blue-500/45 dark:hover:border-cyan-500/50 dark:hover:shadow-[0_0_28px_-8px_rgba(6,182,212,0.3)]"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 text-xs font-mono text-[#0D9488] dark:text-[#10B981]">
                            <span>{project.index}</span>
                            <span aria-hidden="true">·</span>
                            <span className="truncate">{project.typeLabel}</span>
                          </div>

                          <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-[#0F172A] dark:text-white text-balance">
                            {project.title[lang]}
                          </h3>
                          <p className="mt-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                            {project.subtitle[lang]}
                          </p>

                          <div className="mt-5">
                            <ProjectVisual projectId={project.id} lang={lang} />
                          </div>

                          <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                            {project.highlights[lang].map((line, i) => (
                              <li key={i} className="flex items-start gap-2.5">
                                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#2563EB] dark:bg-[#38BDF8] shrink-0" />
                                <span>{line}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="mt-6 border-t border-slate-200 dark:border-slate-800/80 pt-4">
                          <div className="flex flex-wrap gap-2">
                            {project.tools.map((tool) => (
                              <span
                                key={tool}
                                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#070B14]/80 px-2.5 py-1 font-mono text-[11px] text-slate-700 dark:text-slate-300"
                              >
                                <TechIcon name={tool} className="h-3.5 w-3.5 shrink-0" />
                                <span>{tool}</span>
                              </span>
                            ))}
                          </div>
                          <button
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] dark:text-[#38BDF8] hover:text-[#1D4ED8] dark:hover:text-[#7DD3FC] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            {UI_COPY.projects.inspectButton[lang]}
                            <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </button>
                        </div>
                      </motion.article>
                    ))}
                  </AnimatePresence>
                </div>
              </div>
            </section>

            {/* Core Competencies & Skills Matrix (Skill Cards with Tech Icons) */}
            <section
              id="skills"
              className="border-t border-slate-200/80 dark:border-slate-800/80 py-16 md:py-20"
            >
              <div className="mx-auto max-w-6xl px-6">
                <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                  <div>
                    <p className="font-mono text-xs font-medium text-[#2563EB] dark:text-[#38BDF8]">
                      {UI_COPY.skills.kicker[lang]}
                    </p>
                    <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0F172A] dark:text-white text-balance">
                      {UI_COPY.skills.heading[lang]}
                    </h2>
                  </div>

                  <div className="relative w-full md:w-80">
                    <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      value={skillQuery}
                      onChange={(e) => setSkillQuery(e.target.value)}
                      placeholder={UI_COPY.skills.searchPlaceholder[lang]}
                      aria-label={UI_COPY.skills.searchPlaceholder[lang]}
                      className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-[#0B1120]/90 py-2.5 pl-9 pr-9 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-[#3B82F6] focus:outline-none backdrop-blur-sm"
                    />
                    {skillQuery && (
                      <button
                        type="button"
                        onClick={() => setSkillQuery('')}
                        aria-label={UI_COPY.skills.clearFilter[lang]}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                {filteredCompetencies.length === 0 ? (
                  <div className="mt-10 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-[#0B1120]/85 p-10 text-center backdrop-blur-sm">
                    <p className="text-sm text-slate-600 dark:text-slate-300">
                      {UI_COPY.skills.noResults[lang]}
                    </p>
                    <button
                      type="button"
                      onClick={() => setSkillQuery('')}
                      className="mt-3 text-sm font-semibold text-[#2563EB] dark:text-[#38BDF8] hover:underline cursor-pointer"
                    >
                      {UI_COPY.skills.clearFilter[lang]}
                    </button>
                  </div>
                ) : (
                  <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
                    {filteredCompetencies.map((group, groupIdx) => (
                      <motion.div
                        key={group.id}
                        initial={{ opacity: 0, y: 14, scale: 0.98 }}
                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{
                          duration: 0.24,
                          delay: groupIdx * 0.05,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className="rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white/90 dark:bg-[#0B1120]/85 p-6 backdrop-blur-sm transition-colors hover:border-blue-500/40 dark:hover:border-cyan-500/40"
                      >
                        <div className="flex items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800/80 pb-4">
                          <div className="flex items-center gap-3">
                            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 shrink-0">
                              {SKILL_ICONS[group.id]}
                            </div>
                            <h3 className="font-display text-xl font-bold tracking-tight text-[#0F172A] dark:text-white">
                              {group.index}. {group.title[lang]}
                            </h3>
                          </div>
                        </div>
                        <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                          {group.description[lang]}
                        </p>

                        {/* Skill Mini-Cards with Tech Icons */}
                        <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                          {group.items.map((skill) => (
                            <div
                              key={skill}
                              className="flex items-center gap-2.5 rounded-xl border border-slate-200/90 dark:border-slate-800 bg-slate-50/90 dark:bg-[#070B14]/80 px-3 py-2.5 transition-all duration-150 hover:-translate-y-0.5 hover:border-blue-500/40 dark:hover:border-cyan-400/50"
                            >
                              <TechIcon name={skill} className="h-4 w-4 shrink-0" />
                              <span className="text-xs font-medium text-slate-800 dark:text-slate-200 leading-snug">
                                {skill}
                              </span>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>
            </section>

            {/* Experience & Education Vertical Timelines */}
            <section
              id="experience"
              className="border-t border-slate-200/80 dark:border-slate-800/80 py-16 md:py-20"
            >
              <div className="mx-auto max-w-6xl px-6">
                <div className="max-w-2xl">
                  <p className="font-mono text-xs font-medium text-[#0D9488] dark:text-[#10B981]">
                    {UI_COPY.experience.kicker[lang]}
                  </p>
                  <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0F172A] dark:text-white text-balance">
                    {UI_COPY.experience.heading[lang]}
                  </h2>
                </div>

                <div className="mt-10 grid gap-12 lg:grid-cols-12">
                  {/* Work Experience Vertical Timeline */}
                  <div className="lg:col-span-5">
                    <h3 className="text-sm font-semibold text-[#0F172A] dark:text-white border-b border-slate-200 dark:border-slate-800 pb-3">
                      {UI_COPY.experience.workHeading[lang]}
                    </h3>

                    <div className="relative mt-6 pl-6">
                      <div
                        aria-hidden="true"
                        className="absolute left-2 top-2 bottom-2 w-px bg-slate-200 dark:bg-slate-800"
                      />
                      {WORK_EXPERIENCE.map((exp) => (
                        <motion.article
                          key={exp.id}
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true, amount: 0.2 }}
                          transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                          className="relative pb-2"
                        >
                          <span
                            aria-hidden="true"
                            className="absolute -left-[21px] top-2 h-2.5 w-2.5 rounded-full border-2 border-[#3B82F6] bg-white dark:bg-[#070B14] shadow-[0_0_10px_rgba(59,130,246,0.55)]"
                          />
                          <div className="rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white/90 dark:bg-[#0B1120]/85 p-6 backdrop-blur-sm transition-transform duration-200 hover:-translate-y-0.5 hover:border-blue-500/40">
                            <p className="font-mono text-xs font-medium text-[#2563EB] dark:text-[#38BDF8] tabular-nums">
                              {exp.period}
                            </p>
                            <h4 className="mt-2 font-display text-xl font-bold tracking-tight text-[#0F172A] dark:text-white">
                              {exp.role[lang]}
                            </h4>
                            <p className="mt-1 text-sm font-medium text-slate-600 dark:text-slate-400">
                              {exp.context[lang]}
                            </p>
                            <ul className="mt-5 space-y-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                              {exp.highlights[lang].map((point, idx) => (
                                <li key={idx} className="flex items-start gap-2.5">
                                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#0D9488] dark:bg-[#10B981] shrink-0" />
                                  <span>{point}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </motion.article>
                      ))}
                    </div>
                  </div>

                  {/* Education & Organizations Vertical Timeline */}
                  <div id="education" className="lg:col-span-7 scroll-mt-24">
                    <h3 className="text-sm font-semibold text-[#0F172A] dark:text-white border-b border-slate-200 dark:border-slate-800 pb-3">
                      {UI_COPY.experience.eduHeading[lang]}
                    </h3>

                    <div className="relative mt-6 space-y-6 pl-6">
                      <div
                        aria-hidden="true"
                        className="absolute left-2 top-2 bottom-2 w-px bg-slate-200 dark:bg-slate-800"
                      />
                      {EDUCATION_AND_ORGS.map((edu, eduIdx) => (
                        <motion.article
                          key={edu.id}
                          initial={{ opacity: 0, x: 10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true, amount: 0.2 }}
                          transition={{
                            duration: 0.24,
                            delay: eduIdx * 0.06,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className="relative"
                        >
                          <span
                            aria-hidden="true"
                            className={`absolute -left-[21px] top-6 h-2.5 w-2.5 rounded-full border-2 bg-white dark:bg-[#070B14] ${
                              eduIdx === 0
                                ? 'border-[#10B981] shadow-[0_0_10px_rgba(16,185,129,0.55)]'
                                : 'border-slate-400 dark:border-slate-600'
                            }`}
                          />
                          <div className="rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white/90 dark:bg-[#0B1120]/85 p-6 backdrop-blur-sm transition-transform duration-200 hover:-translate-y-0.5 hover:border-cyan-500/40">
                            <div className="flex flex-wrap items-baseline justify-between gap-2">
                              <h4 className="font-display text-xl font-bold tracking-tight text-[#0F172A] dark:text-white">
                                {edu.institution}
                              </h4>
                              <span className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                                {edu.period[lang]}
                              </span>
                            </div>
                            <p className="mt-1 text-sm font-semibold text-[#2563EB] dark:text-[#38BDF8]">
                              {edu.degree[lang]}
                            </p>

                            <div className="mt-5 space-y-4 border-t border-slate-200 dark:border-slate-800/80 pt-4">
                              {edu.details[lang].map((item) => (
                                <div key={item.title}>
                                  <p className="text-sm font-semibold text-[#0F172A] dark:text-slate-100">
                                    {item.title}
                                  </p>
                                  <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                                    {item.description}
                                  </p>
                                </div>
                              ))}
                            </div>
                          </div>
                        </motion.article>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Contact & Collaboration Section */}
            <section
              id="contact"
              className="border-t border-slate-200/80 dark:border-slate-800/80 py-16 md:py-20"
            >
              <div className="mx-auto max-w-6xl px-6">
                <div className="grid gap-10 lg:grid-cols-12">
                  <div className="lg:col-span-5">
                    <p className="font-mono text-xs font-medium text-[#2563EB] dark:text-[#38BDF8]">
                      {UI_COPY.contact.kicker[lang]}
                    </p>
                    <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0F172A] dark:text-white text-balance">
                      {UI_COPY.contact.heading[lang]}
                    </h2>
                    <p className="mt-3 text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
                      {UI_COPY.contact.lead[lang]}
                    </p>

                    <div className="mt-8 space-y-3.5">
                      {/* Email Row with Copy */}
                      <div className="flex items-center justify-between gap-4 rounded-xl border border-slate-200 dark:border-slate-800/90 bg-white/90 dark:bg-[#0B1120]/85 p-4 backdrop-blur-sm">
                        <div className="flex items-center gap-3 min-w-0">
                          <Mail className="h-4 w-4 text-[#2563EB] dark:text-[#38BDF8] shrink-0" />
                          <div className="min-w-0">
                            <p className="text-xs text-slate-500 dark:text-slate-400">
                              {UI_COPY.contact.emailLabel[lang]}
                            </p>
                            <a
                              href={`mailto:${PROFILE.contact.email}`}
                              className="block truncate text-sm font-semibold text-slate-900 dark:text-white hover:text-[#2563EB] dark:hover:text-[#38BDF8]"
                            >
                              {PROFILE.contact.email}
                            </a>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleCopy(PROFILE.contact.email, 'email')}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          {copiedField === 'email' ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-[#10B981]" />
                              {UI_COPY.contact.copied[lang]}
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              {UI_COPY.contact.copy[lang]}
                            </>
                          )}
                        </button>
                      </div>

                      {/* WhatsApp / Phone Row */}
                      <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 dark:border-slate-800/90 bg-white/90 dark:bg-[#0B1120]/85 p-4 backdrop-blur-sm">
                        <div className="flex items-center gap-3 min-w-0">
                          <Phone className="h-4 w-4 text-[#0D9488] dark:text-[#10B981] shrink-0" />
                          <div className="min-w-0">
                            <p className="text-xs text-slate-500 dark:text-slate-400">
                              {UI_COPY.contact.phoneLabel[lang]}
                            </p>
                            <a
                              href={PROFILE.contact.phoneHref}
                              className="block font-mono text-sm font-semibold text-slate-900 dark:text-white hover:text-[#10B981]"
                            >
                              {PROFILE.contact.phone}
                            </a>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => handleCopy(PROFILE.contact.phone, 'phone')}
                            aria-label={UI_COPY.contact.copy[lang]}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 px-2.5 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap cursor-pointer"
                          >
                            {copiedField === 'phone' ? (
                              <Check className="h-3.5 w-3.5 text-[#10B981]" />
                            ) : (
                              <Copy className="h-3.5 w-3.5" />
                            )}
                          </button>
                          <a
                            href={PROFILE.contact.whatsappHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-lg bg-[#0D9488] dark:bg-[#10B981] px-3 py-1.5 text-xs font-semibold text-white dark:text-slate-950 hover:bg-[#0F766E] dark:hover:bg-[#34D399] transition-colors whitespace-nowrap"
                          >
                            <MessageCircle className="h-3.5 w-3.5" />
                            {UI_COPY.contact.openWhatsapp[lang]}
                          </a>
                        </div>
                      </div>

                      {/* Location Row */}
                      <div className="flex items-center gap-3 rounded-xl border border-slate-200 dark:border-slate-800/90 bg-white/90 dark:bg-[#0B1120]/85 p-4 backdrop-blur-sm">
                        <MapPin className="h-4 w-4 text-slate-500 dark:text-slate-400 shrink-0" />
                        <div>
                          <p className="text-xs text-slate-500 dark:text-slate-400">
                            {UI_COPY.contact.locationLabel[lang]}
                          </p>
                          <p className="text-sm font-semibold text-slate-900 dark:text-white">
                            {PROFILE.contact.location}
                          </p>
                        </div>
                      </div>

                      {/* LinkedIn & GitHub Links */}
                      <div className="rounded-xl border border-slate-200 dark:border-slate-800/90 bg-white/90 dark:bg-[#0B1120]/85 p-4 backdrop-blur-sm">
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {UI_COPY.contact.socialTitle[lang]}
                        </p>
                        <div className="mt-2.5 flex flex-wrap items-center gap-2.5">
                          <a
                            href={PROFILE.contact.linkedinHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-[#3B82F6] hover:text-[#2563EB] dark:hover:text-[#38BDF8] transition-colors"
                          >
                            LinkedIn
                            <ExternalLink className="h-3 w-3" />
                          </a>
                          <a
                            href={PROFILE.contact.githubHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-[#3B82F6] hover:text-[#2563EB] dark:hover:text-[#38BDF8] transition-colors"
                          >
                            GitHub
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Message Composer */}
                  <div className="lg:col-span-7">
                    <form
                      onSubmit={handleEmailDraft}
                      className="rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white/90 dark:bg-[#0B1120]/85 p-6 md:p-8 backdrop-blur-sm"
                    >
                      <h3 className="font-display text-xl font-bold tracking-tight text-[#0F172A] dark:text-white">
                        {UI_COPY.contact.formTitle[lang]}
                      </h3>

                      <div className="mt-6 grid gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="sender-name"
                            className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                          >
                            {UI_COPY.contact.nameLabel[lang]}
                          </label>
                          <input
                            id="sender-name"
                            type="text"
                            value={senderName}
                            onChange={(e) => setSenderName(e.target.value)}
                            placeholder={UI_COPY.contact.namePlaceholder[lang]}
                            className="mt-1.5 w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-[#F8FAFC] dark:bg-[#070B14] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-[#3B82F6] focus:bg-white dark:focus:bg-[#0B1120] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="message-subject"
                            className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                          >
                            {UI_COPY.contact.subjectLabel[lang]}
                          </label>
                          <input
                            id="message-subject"
                            type="text"
                            value={messageSubject}
                            onChange={(e) => setMessageSubject(e.target.value)}
                            placeholder={UI_COPY.contact.subjectPlaceholder[lang]}
                            className="mt-1.5 w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-[#F8FAFC] dark:bg-[#070B14] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-[#3B82F6] focus:bg-white dark:focus:bg-[#0B1120] focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="mt-4">
                        <label
                          htmlFor="message-body"
                          className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                        >
                          {UI_COPY.contact.messageLabel[lang]}
                        </label>
                        <textarea
                          id="message-body"
                          rows={5}
                          value={messageBody}
                          onChange={(e) => setMessageBody(e.target.value)}
                          placeholder={UI_COPY.contact.messagePlaceholder[lang]}
                          className="mt-1.5 w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-[#F8FAFC] dark:bg-[#070B14] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-[#3B82F6] focus:bg-white dark:focus:bg-[#0B1120] focus:outline-none"
                        />
                      </div>

                      <div className="mt-6 flex flex-wrap items-center gap-3">
                        <button
                          type="submit"
                          className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] dark:bg-[#3B82F6] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1D4ED8] dark:hover:bg-[#2563EB] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <Mail className="h-4 w-4" />
                          {UI_COPY.contact.sendEmail[lang]}
                        </button>
                        <button
                          type="button"
                          onClick={handleCopyMessageDraft}
                          className="inline-flex items-center gap-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-2.5 text-sm font-semibold text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          {copiedField === 'message' ? (
                            <Check className="h-4 w-4 text-[#10B981]" />
                          ) : (
                            <Copy className="h-4 w-4" />
                          )}
                          {UI_COPY.contact.copyMessage[lang]}
                        </button>
                      </div>

                      {draftNotice && (
                        <p
                          role="status"
                          className="mt-4 text-xs font-medium text-[#2563EB] dark:text-[#38BDF8]"
                        >
                          {UI_COPY.contact.draftReady[lang]}
                        </p>
                      )}
                    </form>
                  </div>
                </div>
              </div>
            </section>
          </main>

          {/* Quiet Editorial Footer */}
          <footer className="border-t border-slate-200/80 dark:border-slate-800/80 bg-white/80 dark:bg-[#070B14]/85 py-8 backdrop-blur-md">
            <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 sm:flex-row sm:items-center">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                © 2026 {PROFILE.fullName} · {PROFILE.role[lang]}
              </p>
              <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-slate-600 dark:text-slate-300">
                <a
                  href="#projects"
                  className="hover:text-slate-900 dark:hover:text-white transition-colors"
                >
                  {UI_COPY.nav.projects[lang]}
                </a>
                <a
                  href="#skills"
                  className="hover:text-slate-900 dark:hover:text-white transition-colors"
                >
                  {UI_COPY.nav.skills[lang]}
                </a>
                <a
                  href={PROFILE.contact.linkedinHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-slate-900 dark:hover:text-white transition-colors"
                >
                  LinkedIn
                </a>
                <a
                  href={PROFILE.contact.githubHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-slate-900 dark:hover:text-white transition-colors"
                >
                  GitHub
                </a>
                <button
                  type="button"
                  onClick={() => setIsCvOpen(true)}
                  className="hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
                >
                  {UI_COPY.hero.previewCv[lang]}
                </button>
                <a
                  href={PROFILE.contact.cvPdfPath}
                  download={PROFILE.contact.cvFilename}
                  className="text-[#2563EB] dark:text-[#38BDF8] hover:text-[#1D4ED8] dark:hover:text-[#7DD3FC] transition-colors"
                >
                  {UI_COPY.nav.downloadCv[lang]}
                </a>
              </div>
            </div>
          </footer>
        </div>

        {/* Project Case Study Modal */}
        <ProjectDetailModal
          project={selectedProject}
          lang={lang}
          onClose={() => setSelectedProject(null)}
        />

        {/* CV PDF Preview Modal */}
        <CvPreviewModal
          open={isCvOpen}
          lang={lang}
          onClose={() => setIsCvOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}

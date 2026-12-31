import { useState } from 'react';
import {
  ArrowUp,
  ArrowUpRight,
  Atom,
  Award,
  Check,
  Cloud,
  Code2,
  Copy,
  Database,
  Eye,
  FileCode2,
  FileText,
  GitBranch,
  GraduationCap,
  Mail,
  ShieldCheck,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { CertificateModal } from './components/CertificateModal';
import { IntroPage } from './components/IntroPage';
import { Navbar } from './components/Navbar';
import { ProjectArtwork } from './components/ProjectArtwork';
import { ProjectModal } from './components/ProjectModal';
import { ResumeModal } from './components/ResumeModal';
import { SectionHeading } from './components/SectionHeading';
import { ToolsModal } from './components/ToolsModal';
import {
  CERTIFICATIONS,
  EDUCATION,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  type CertificationItem,
  type ProjectAccent,
  type ProjectItem,
  type SkillItem,
} from './data/portfolio';

type ProjectFilter = 'all' | 'live' | 'in-development' | 'portal';

const PROJECT_FILTERS: { id: ProjectFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'live', label: 'Live' },
  { id: 'in-development', label: 'In Development' },
  { id: 'portal', label: 'Portal' },
];

const PROJECT_CARD_STYLES: Record<
  ProjectAccent,
  {
    cardHover: string;
    glowOverlay: string;
    indexText: string;
    statusText: string;
    detailsHover: string;
    liveLink: string;
    logoBox: string;
  }
> = {
  moneyflow: {
    cardHover:
      'hover:border-emerald-400/40 hover:shadow-[0_12px_40px_-20px_rgba(16,185,129,0.38)]',
    glowOverlay:
      'bg-[radial-gradient(ellipse_60%_50%_at_90%_0%,rgba(16,185,129,0.12),transparent_70%)]',
    indexText: 'text-emerald-400',
    statusText: 'text-emerald-300/90',
    detailsHover: 'hover:text-emerald-300',
    liveLink: 'text-emerald-400 hover:text-emerald-300',
    logoBox: 'border-emerald-400/25 bg-emerald-500/[0.08]',
  },
  jarvis: {
    cardHover:
      'hover:border-cyan-400/40 hover:shadow-[0_12px_40px_-20px_rgba(34,211,238,0.36)]',
    glowOverlay:
      'bg-[radial-gradient(ellipse_60%_50%_at_90%_0%,rgba(14,165,233,0.14),transparent_70%)]',
    indexText: 'text-cyan-400',
    statusText: 'text-sky-300/90',
    detailsHover: 'hover:text-cyan-300',
    liveLink: 'text-sky-400 hover:text-cyan-300',
    logoBox: 'border-cyan-400/25 bg-cyan-500/[0.08]',
  },
  'events-hub': {
    cardHover:
      'hover:border-purple-400/40 hover:shadow-[0_12px_40px_-20px_rgba(168,85,247,0.32)]',
    glowOverlay:
      'bg-[radial-gradient(ellipse_48%_52%_at_10%_0%,rgba(168,85,247,0.12),transparent_70%),radial-gradient(ellipse_45%_50%_at_95%_100%,rgba(249,115,22,0.10),transparent_70%)]',
    indexText: 'text-purple-300',
    statusText: 'text-orange-300/90',
    detailsHover: 'hover:text-orange-300',
    liveLink: 'text-purple-300 hover:text-orange-300',
    logoBox: 'border-orange-400/25 bg-orange-500/[0.08]',
  },
};

function renderSkillIcon(iconKey: SkillItem['iconKey'], color: string) {
  const iconProps = { className: 'h-4 w-4 shrink-0', style: { color } };
  switch (iconKey) {
    case 'python':
      return <Terminal {...iconProps} />;
    case 'web':
      return <FileCode2 {...iconProps} />;
    case 'react':
      return <Atom {...iconProps} />;
    case 'git':
      return <GitBranch {...iconProps} />;
    case 'supabase':
      return <Database {...iconProps} />;
    case 'ai':
      return <Sparkles {...iconProps} />;
    case 'cloud':
      return <Cloud {...iconProps} />;
    default:
      return <Code2 {...iconProps} />;
  }
}

export default function App() {
  const [selectedFilter, setSelectedFilter] = useState<ProjectFilter>('all');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [activeCertificate, setActiveCertificate] =
    useState<CertificationItem | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const scrollToSection = (sectionId?: string) => {
    const targetId = sectionId ?? 'about';
    window.history.pushState(null, '', `#${targetId}`);
    if (targetId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const visibleProjects =
    selectedFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedFilter);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      setCopiedEmail(false);
    }
  };

  const blockCertInteraction = (e: React.SyntheticEvent) => {
    e.preventDefault();
  };

  return (
    <div className="min-h-screen bg-[#090A0D] text-[#F4F5F7]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-blue-500 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        <IntroPage
          onEnterPortfolio={scrollToSection}
          onOpenResume={() => setResumeOpen(true)}
        />

        {/* About & Education Timeline Bento Section */}
        <section
          id="about"
          className="border-t border-white/[0.06] py-20 sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <SectionHeading
              index="01"
              title="About Me"
              description="Student-first mindset grounded in curiosity, steady fundamentals, and hands-on building."
            />

            <div className="grid gap-5 lg:grid-cols-12">
              {/* Primary About narrative */}
              <article className="bento-card rounded-2xl p-7 sm:p-8 lg:col-span-7">
                <h3 className="font-display text-xl font-semibold text-[#F4F5F7]">
                  Learning by building real software
                </h3>
                <div className="mt-5 space-y-4 text-base leading-relaxed text-[#B2B8C4]">
                  {PROFILE.aboutParagraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              </article>

              {/* Principles bento card */}
              <article className="bento-card rounded-2xl p-7 sm:p-8 lg:col-span-5">
                <h3 className="font-display text-xl font-semibold text-[#F4F5F7]">
                  How I approach work
                </h3>
                <ul className="mt-5 divide-y divide-white/[0.07]">
                  {PROFILE.principles.map((principle) => (
                    <li
                      key={principle.index}
                      className="py-4 first:pt-0 last:pb-0"
                    >
                      <div className="flex items-baseline gap-3">
                        <span
                          className={`font-mono text-xs tabular-nums ${principle.accentClass}`}
                        >
                          {principle.index}
                        </span>
                        <h4 className="font-display text-base font-medium text-[#F4F5F7]">
                          {principle.title}
                        </h4>
                      </div>
                      <p className="mt-1.5 pl-7 text-sm leading-relaxed text-[#A1A7B3]">
                        {principle.body}
                      </p>
                    </li>
                  ))}
                </ul>
              </article>

              {/* Education Timeline */}
              <article className="bento-card rounded-2xl p-7 sm:p-8 lg:col-span-12">
                <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.07] pb-5">
                  <div>
                    <span className="inline-flex items-center gap-2 text-xs text-teal-400">
                      <GraduationCap className="h-4 w-4" />
                      <span>Academic Path</span>
                    </span>
                    <h3 className="mt-2 font-display text-2xl font-semibold text-[#F4F5F7]">
                      Education
                    </h3>
                  </div>
                  <p className="text-sm text-[#9AA2B0]">
                    Undergraduate engineering through secondary schooling
                  </p>
                </div>

                <ol className="relative space-y-8 pl-8 sm:pl-10">
                  {/* Continuous gradient timeline rail */}
                  <span
                    aria-hidden="true"
                    className="absolute bottom-2 left-[11px] top-2 w-px bg-gradient-to-b from-blue-400 via-teal-400 to-amber-400/70 sm:left-[13px]"
                  />

                  {EDUCATION.map((item) => (
                    <li key={item.id} className="relative">
                      {/* Colorful milestone indicator */}
                      <span
                        aria-hidden="true"
                        className={`absolute -left-[27px] top-1.5 h-3 w-3 rounded-full ring-4 ring-[#101218] sm:-left-[33px] ${item.nodeClass}`}
                      />

                      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                        <div className="max-w-2xl">
                          <p
                            className={`text-xs font-medium ${item.accentTextClass}`}
                          >
                            {item.period}
                          </p>
                          <h4 className="mt-1 font-display text-xl font-semibold text-[#F4F5F7]">
                            {item.institution}
                          </h4>
                          <p className="mt-1 text-sm font-medium text-[#D4D8E0]">
                            {item.program}
                          </p>
                          <p className="mt-2 text-sm leading-relaxed text-[#A1A7B3]">
                            {item.detail}
                          </p>
                        </div>

                        {item.highlight ? (
                          <div className="shrink-0 sm:text-right">
                            <p className="text-xs text-[#9AA2B0]">
                              {item.highlightLabel ?? 'Score'}
                            </p>
                            <p
                              className={`mt-0.5 font-mono text-2xl font-medium tabular-nums ${item.accentTextClass}`}
                            >
                              {item.highlight}
                            </p>
                          </div>
                        ) : null}
                      </div>
                    </li>
                  ))}
                </ol>
              </article>
            </div>
          </div>
        </section>

        {/* Skills Section — Technology-specific colors */}
        <section
          id="skills"
          className="glow-skills border-t border-white/[0.06] py-20 sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <p className="mb-2.5 font-mono text-xs tabular-nums tracking-wider text-blue-400/90">
                  02.
                </p>
                <h2 className="font-display text-3xl font-semibold tracking-tight text-[#F4F5F7] sm:text-4xl">
                  Technical Skills
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#A1A7B3]">
                  The languages, tools, and platforms I use to learn and build.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setToolsOpen(true)}
                className="inline-flex min-h-[44px] w-fit shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border border-purple-400/35 bg-gradient-to-r from-purple-500/[0.14] via-indigo-500/[0.12] to-cyan-500/[0.12] px-5 py-2.5 text-sm font-medium text-[#F4F5F7] transition-all duration-150 hover:border-cyan-400/50 hover:shadow-[0_10px_28px_-12px_rgba(139,92,246,0.5)]"
              >
                <Sparkles className="h-4 w-4 text-purple-300" />
                <span>AI Tools & Platforms</span>
              </button>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              {SKILL_GROUPS.map((group) => (
                <article
                  key={group.id}
                  className="bento-card flex flex-col rounded-2xl p-7 hover:border-white/[0.16]"
                >
                  <p
                    className={`font-mono text-xs tabular-nums ${group.accentTextClass}`}
                  >
                    {group.index}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-semibold text-[#F4F5F7]">
                    {group.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#A1A7B3]">
                    {group.description}
                  </p>

                  <ul className="mt-6 divide-y divide-white/[0.07]">
                    {group.items.map((skill) => (
                      <li key={skill.name} className="py-3.5 first:pt-0 last:pb-0">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-2.5 font-medium text-[#F4F5F7]">
                            {renderSkillIcon(skill.iconKey, skill.accentHex)}
                            <span>{skill.name}</span>
                          </span>
                          {skill.note ? (
                            <span
                              className="text-xs font-medium"
                              style={{ color: skill.accentHex }}
                            >
                              {skill.note}
                            </span>
                          ) : null}
                        </div>
                        <p className="mt-1.5 pl-[26px] text-sm leading-relaxed text-[#9AA2B0]">
                          {skill.context}
                        </p>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Projects Section — Project-specific accent colors */}
        <section
          id="projects"
          className="glow-projects border-t border-white/[0.06] py-20 sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <p className="mb-2.5 font-mono text-xs tabular-nums tracking-wider text-blue-400/90">
                  03.
                </p>
                <h2 className="font-display text-3xl font-semibold tracking-tight text-[#F4F5F7] sm:text-4xl">
                  Featured Projects
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#A1A7B3]">
                  Hands-on work spanning personal finance tooling, local AI automation, and campus event software. Only verified links are displayed.
                </p>
              </div>

              {/* Interactive segmented filter control */}
              <div
                role="group"
                aria-label="Filter projects by status"
                className="inline-flex w-fit items-center gap-1 rounded-xl border border-white/[0.08] bg-[#101218] p-1"
              >
                {PROJECT_FILTERS.map((filter) => {
                  const isSelected = selectedFilter === filter.id;
                  return (
                    <button
                      key={filter.id}
                      type="button"
                      onClick={() => setSelectedFilter(filter.id)}
                      aria-pressed={isSelected}
                      className={`whitespace-nowrap shrink-0 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors duration-150 ${
                        isSelected
                          ? 'bg-[#F4F5F7] text-[#090A0D]'
                          : 'text-[#A1A7B3] hover:text-[#F4F5F7]'
                      }`}
                    >
                      {filter.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid gap-5 lg:grid-cols-12">
              {visibleProjects.map((project) => {
                const styles = PROJECT_CARD_STYLES[project.accent];
                const colSpanClass =
                  selectedFilter !== 'all'
                    ? 'lg:col-span-6'
                    : project.featuredSpan === 'wide'
                      ? 'lg:col-span-7'
                      : project.featuredSpan === 'narrow'
                        ? 'lg:col-span-5'
                        : 'lg:col-span-12';

                const isFullRow =
                  selectedFilter === 'all' && project.featuredSpan === 'full';

                return (
                  <article
                    key={project.id}
                    className={`bento-card bento-card-interactive overflow-hidden rounded-2xl ${colSpanClass} ${styles.cardHover}`}
                  >
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-0 ${styles.glowOverlay}`}
                    />
                    <div
                      className={`relative grid h-full ${
                        isFullRow ? 'lg:grid-cols-12' : 'grid-cols-1'
                      }`}
                    >
                      <div
                        className={`p-3 ${isFullRow ? 'lg:col-span-6' : ''}`}
                      >
                        <button
                          type="button"
                          onClick={() => setActiveProject(project)}
                          aria-label={`View details for ${project.title}`}
                          className="group block h-full w-full text-left"
                        >
                          <ProjectArtwork
                            accent={project.accent}
                            title={project.title}
                            logoUrl={project.logoUrl}
                            compact={!isFullRow}
                          />
                        </button>
                      </div>

                      <div
                        className={`flex flex-col justify-between p-6 sm:p-7 ${
                          isFullRow ? 'lg:col-span-6 lg:p-8' : ''
                        }`}
                      >
                        <div>
                          <div className="flex items-center gap-2 text-xs text-[#A1A7B3]">
                            <span
                              className={`font-mono tabular-nums ${styles.indexText}`}
                            >
                              {project.index}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className={styles.statusText}>
                              {project.statusLabel}
                            </span>
                          </div>

                          <h3 className="mt-2.5 font-display text-2xl font-semibold tracking-tight text-[#F4F5F7]">
                            {project.title}
                          </h3>

                          <p className="mt-3 text-sm leading-relaxed text-[#B2B8C4] sm:text-base">
                            {project.summary}
                          </p>
                        </div>

                        <div className="mt-7 flex flex-wrap items-center gap-4 border-t border-white/[0.07] pt-5">
                          <button
                            type="button"
                            onClick={() => setActiveProject(project)}
                            className={`text-sm font-medium text-[#F4F5F7] transition-colors ${styles.detailsHover}`}
                          >
                            Project Details
                          </button>

                          {project.liveUrl ? (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={`inline-flex items-center gap-1.5 text-sm font-medium transition-colors ${styles.liveLink}`}
                            >
                              <span>Live Demo</span>
                              <ArrowUpRight className="h-4 w-4" />
                            </a>
                          ) : (
                            <span className="text-xs text-[#8D95A5]">
                              No public URL yet
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Certifications Section — Subtle Gold & Teal accents, View-Only Previews */}
        <section
          id="certifications"
          className="glow-certifications border-t border-white/[0.06] py-20 sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <SectionHeading
              index="04"
              title="Certifications"
              description="Verified workshops, hackathons, and technical courses. Certificates open in a view-only preview modal to protect personal credentials."
            />

            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {CERTIFICATIONS.map((cert) => {
                const isGold = cert.accentTone === 'gold';
                const hoverBorder = isGold
                  ? 'hover:border-amber-400/35 hover:shadow-[0_12px_36px_-22px_rgba(251,191,36,0.32)]'
                  : 'hover:border-teal-400/35 hover:shadow-[0_12px_36px_-22px_rgba(45,212,191,0.32)]';
                const accentText = isGold ? 'text-amber-300' : 'text-teal-300';
                const softGlow = isGold
                  ? 'bg-[radial-gradient(ellipse_65%_55%_at_100%_0%,rgba(245,158,11,0.09),transparent_72%)]'
                  : 'bg-[radial-gradient(ellipse_65%_55%_at_100%_0%,rgba(20,184,166,0.09),transparent_72%)]';

                return (
                  <article
                    key={cert.id}
                    className={`bento-card bento-card-interactive flex flex-col justify-between overflow-hidden rounded-2xl p-6 ${hoverBorder}`}
                  >
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-0 ${softGlow}`}
                    />
                    <div className="relative">
                      {/* Protected preview thumbnail */}
                      {cert.fileType === 'image' ? (
                        <button
                          type="button"
                          onClick={() => setActiveCertificate(cert)}
                          onContextMenu={blockCertInteraction}
                          onDragStart={blockCertInteraction}
                          aria-label={`Preview ${cert.title}`}
                          className="certificate-protected group mb-5 block w-full overflow-hidden rounded-xl border border-white/[0.1] bg-[#0B0D12]"
                        >
                          <img
                            src={cert.fileUrl}
                            alt={`${cert.title} certificate issued by ${cert.issuer}`}
                            draggable={false}
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            onContextMenu={blockCertInteraction}
                            onDragStart={blockCertInteraction}
                            className="pointer-events-none aspect-[1.42/1] w-full select-none bg-white object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                          />
                        </button>
                      ) : null}

                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className={`inline-flex items-center gap-1.5 ${accentText}`}>
                          <Award className="h-3.5 w-3.5 shrink-0" />
                          <span>{cert.type}</span>
                        </span>
                      </div>

                      <h3 className="mt-3 font-display text-lg font-semibold leading-snug text-[#F4F5F7]">
                        {cert.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-[#C2C7D1]">
                        {cert.issuer}
                      </p>
                      <p className="mt-1 font-mono text-xs tabular-nums text-[#8D95A5]">
                        {cert.issuedDate}
                        {cert.credentialId ? ` · ${cert.credentialId}` : ''}
                      </p>
                    </div>

                    <div className="relative mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] pt-4 text-sm">
                      <button
                        type="button"
                        onClick={() => setActiveCertificate(cert)}
                        className={`inline-flex items-center gap-1.5 font-medium text-[#F4F5F7] transition-colors ${
                          isGold ? 'hover:text-amber-300' : 'hover:text-teal-300'
                        }`}
                      >
                        <Eye className="h-4 w-4" />
                        <span>Preview</span>
                      </button>

                      {cert.verifyUrl ? (
                        <a
                          href={cert.verifyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex items-center gap-1 text-xs font-medium transition-colors ${accentText} hover:underline`}
                        >
                          <ShieldCheck className="h-3.5 w-3.5" />
                          <span>Verify</span>
                          <ArrowUpRight className="h-3 w-3" />
                        </a>
                      ) : (
                        <span className="text-xs text-[#7F8796]">
                          View-only
                        </span>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="mt-5 flex flex-col justify-between gap-3 rounded-2xl border border-dashed border-white/[0.14] bg-white/[0.015] p-6 sm:flex-row sm:items-center">
              <div>
                <p className="font-display text-base font-medium text-[#D4D8E0]">
                  Future Certifications
                </p>
                <p className="mt-1 text-sm text-[#9AA2B0]">
                  Space reserved for upcoming credentials in artificial intelligence, cloud computing, and software engineering.
                </p>
              </div>
              <span className="shrink-0 text-xs text-teal-400/80">
                Continuously learning
              </span>
            </div>
          </div>
        </section>

        {/* Resume Section — Unchanged resume preview & print/PDF flow */}
        <section
          id="resume"
          className="border-t border-white/[0.06] py-20 sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="bento-card rounded-2xl p-7 sm:p-10">
              <div className="grid items-center gap-8 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <p className="mb-2.5 font-mono text-xs tabular-nums tracking-wider text-blue-400/90">
                    05.
                  </p>
                  <h2 className="font-display text-3xl font-semibold tracking-tight text-[#F4F5F7] sm:text-4xl">
                    Resume
                  </h2>
                  <p className="mt-4 max-w-xl text-base leading-relaxed text-[#B2B8C4]">
                    View a clean, printable resume compiled from the details on this page and save it directly as a PDF anytime.
                  </p>
                  <p className="mt-3 text-xs text-[#8D95A5]">
                    Prefer a custom file? Place it at{' '}
                    <code className="rounded bg-white/[0.06] px-1.5 py-0.5 font-mono text-[11px] text-[#D4D8E0]">
                      public/resume.pdf
                    </code>
                    .
                  </p>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
                  <button
                    type="button"
                    onClick={() => setResumeOpen(true)}
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 px-6 py-2.5 text-sm font-medium text-white shadow-[0_10px_28px_-12px_rgba(99,102,241,0.7)] transition-opacity hover:opacity-90"
                  >
                    <FileText className="h-4 w-4" />
                    <span>View & Print Resume</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section
          id="contact"
          className="border-t border-white/[0.06] py-20 sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <SectionHeading
              index="06"
              title="Contact"
              description="Open to connecting with developers, mentors, and students working on practical software, AI, and cloud projects."
            />

            <div className="grid gap-5 md:grid-cols-3">
              <div className="bento-card flex flex-col justify-between rounded-2xl p-7 hover:border-blue-400/35">
                <div>
                  <span className="inline-flex items-center gap-2 text-xs text-blue-400">
                    <Mail className="h-4 w-4" />
                    <span>Email</span>
                  </span>
                  <p className="mt-4 break-all font-display text-lg font-medium text-[#F4F5F7]">
                    {PROFILE.email}
                  </p>
                </div>
                <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-white/[0.07] pt-4 text-sm">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-1.5 font-medium text-[#F4F5F7] transition-colors hover:text-blue-400"
                  >
                    <span>Send Email</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 text-[#A1A7B3] transition-colors hover:text-[#F4F5F7]"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        <span className="text-emerald-400">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bento-card bento-card-interactive flex flex-col justify-between rounded-2xl p-7 hover:border-purple-400/35"
              >
                <div>
                  <span className="text-xs text-purple-400">Code & Projects</span>
                  <p className="mt-4 font-display text-lg font-medium text-[#F4F5F7]">
                    GitHub
                  </p>
                  <p className="mt-1 text-sm text-[#A1A7B3]">
                    {PROFILE.githubHandle}
                  </p>
                </div>
                <span className="mt-6 inline-flex items-center gap-1.5 border-t border-white/[0.07] pt-4 text-sm font-medium text-[#F4F5F7]">
                  <span>Visit Profile</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-purple-400" />
                </span>
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bento-card bento-card-interactive flex flex-col justify-between rounded-2xl p-7 hover:border-cyan-400/35"
              >
                <div>
                  <span className="text-xs text-cyan-400">Professional Network</span>
                  <p className="mt-4 font-display text-lg font-medium text-[#F4F5F7]">
                    LinkedIn
                  </p>
                  <p className="mt-1 truncate text-sm text-[#A1A7B3]">
                    akhil-padige-2a7490443
                  </p>
                </div>
                <span className="mt-6 inline-flex items-center gap-1.5 border-t border-white/[0.07] pt-4 text-sm font-medium text-[#F4F5F7]">
                  <span>Connect</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-cyan-400" />
                </span>
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Minimal Footer */}
      <footer className="border-t border-white/[0.07] py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-5 text-sm text-[#8D95A5] sm:flex-row sm:items-center sm:px-8">
          <p>© 2027 {PROFILE.name}</p>

          <div className="flex flex-wrap items-center gap-6">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#F4F5F7]"
            >
              GitHub
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#F4F5F7]"
            >
              LinkedIn
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="transition-colors hover:text-[#F4F5F7]"
            >
              Email
            </a>
            <button
              type="button"
              onClick={() => scrollToSection('home')}
              className="inline-flex items-center gap-1 text-[#A1A7B3] transition-colors hover:text-[#F4F5F7]"
            >
              <span>Top</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </footer>

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
      <CertificateModal
        certificate={activeCertificate}
        onClose={() => setActiveCertificate(null)}
      />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
      <ToolsModal open={toolsOpen} onClose={() => setToolsOpen(false)} />
    </div>
  );
}

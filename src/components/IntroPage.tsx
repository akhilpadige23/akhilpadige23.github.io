import { useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  FileText,
} from 'lucide-react';
import { CERTIFICATIONS, PROFILE, PROJECTS } from '../data/portfolio';
import { ResilientImage } from './ResilientImage';

interface IntroPageProps {
  onEnterPortfolio: (sectionId?: string) => void;
  onOpenResume: () => void;
}

interface FocusTopic {
  id: string;
  label: string;
  accentClass: string;
  activeTabClass: string;
}

const FOCUS_TOPICS: FocusTopic[] = [
  {
    id: 'ai',
    label: 'Artificial Intelligence',
    accentClass: 'text-purple-300',
    activeTabClass: 'border-purple-400/50 bg-purple-500/15 text-purple-200',
  },
  {
    id: 'cloud',
    label: 'Cloud Computing',
    accentClass: 'text-sky-300',
    activeTabClass: 'border-sky-400/50 bg-sky-500/15 text-sky-200',
  },
  {
    id: 'software',
    label: 'Software Development',
    accentClass: 'text-emerald-300',
    activeTabClass: 'border-emerald-400/50 bg-emerald-500/15 text-emerald-200',
  },
  {
    id: 'automation',
    label: 'Automation',
    accentClass: 'text-amber-300',
    activeTabClass: 'border-amber-400/50 bg-amber-500/15 text-amber-200',
  },
];

const CHAPTER_LINKS = [
  {
    id: 'about',
    index: '01',
    title: 'About & Education',
    subtitle: 'Story, mindset, and academic timeline',
    accentClass: 'group-hover:text-teal-300',
    borderHover: 'hover:border-teal-400/35',
    indexClass: 'text-teal-400',
  },
  {
    id: 'skills',
    index: '02',
    title: 'Technical Skills',
    subtitle: 'Python, React, Git, Supabase, AI & Cloud',
    accentClass: 'group-hover:text-cyan-300',
    borderHover: 'hover:border-cyan-400/35',
    indexClass: 'text-cyan-400',
  },
  {
    id: 'projects',
    index: '03',
    title: 'Featured Projects',
    subtitle: 'MoneyFlow, Events Hub, and J.A.R.V.I.S.',
    accentClass: 'group-hover:text-emerald-300',
    borderHover: 'hover:border-emerald-400/35',
    indexClass: 'text-emerald-400',
  },
  {
    id: 'certifications',
    index: '04',
    title: 'Certifications',
    subtitle: 'Verified workshops, hackathon & courses',
    accentClass: 'group-hover:text-amber-300',
    borderHover: 'hover:border-amber-400/35',
    indexClass: 'text-amber-400',
  },
] as const;

export function IntroPage({ onEnterPortfolio, onOpenResume }: IntroPageProps) {
  const heroRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  const [bouncedKeys, setBouncedKeys] = useState<Set<string>>(() => new Set());
  const [activeTopicId, setActiveTopicId] = useState<string>(FOCUS_TOPICS[0].id);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const activeTopic =
    FOCUS_TOPICS.find((topic) => topic.id === activeTopicId) ?? FOCUS_TOPICS[0];

  const handleHeroPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const el = heroRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    el.style.setProperty('--spot-x', `${x.toFixed(1)}%`);
    el.style.setProperty('--spot-y', `${y.toFixed(1)}%`);
  };

  const handleCardPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    const rotateY = px * 10;
    const rotateX = -py * 10;
    el.style.transform = `perspective(950px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.015, 1.015, 1.015)`;
  };

  const handleCardPointerLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.transform =
      'perspective(950px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
  };

  const triggerBounce = (key: string) => {
    setBouncedKeys((prev) => {
      const next = new Set(prev);
      next.delete(key);
      return next;
    });
    window.requestAnimationFrame(() => {
      setBouncedKeys((prev) => {
        const next = new Set(prev);
        next.add(key);
        return next;
      });
      window.setTimeout(() => {
        setBouncedKeys((prev) => {
          if (!prev.has(key)) return prev;
          const next = new Set(prev);
          next.delete(key);
          return next;
        });
      }, 540);
    });
  };

  const triggerWave = () => {
    const letters = [
      ...'Akhil'.split('').map((_, i) => `first-${i}`),
      ...'Padige'.split('').map((_, i) => `last-${i}`),
    ];
    letters.forEach((key, idx) => {
      window.setTimeout(() => triggerBounce(key), idx * 50);
    });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <div className="intro-atmosphere relative min-h-[calc(100svh-4rem)] overflow-x-clip">
      {/* Opening Full-Viewport Grand Interactive Centerpiece */}
      <section
        id="home"
        ref={heroRef}
        onPointerMove={handleHeroPointerMove}
        aria-label="Introduction"
        className="relative mx-auto flex min-h-[calc(100svh-4rem)] max-w-6xl flex-col justify-between px-5 pt-10 pb-10 sm:px-8 sm:pt-14 lg:pt-16"
      >
        {/* Subtle cursor-tracking spotlight glow scoped to the Introduction section */}
        <div
          aria-hidden="true"
          className="intro-spotlight pointer-events-none absolute inset-0 z-0"
        />

        {/* Top editorial coordinate line */}
        <div className="intro-rise relative z-10 flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-5 text-xs text-[#A1A7B3] sm:text-sm">
          <span>
            <span>B.Tech CSE (Data Science)</span>
            <span aria-hidden="true" className="mx-2 text-purple-400/60">
              ·
            </span>
            <span>Malla Reddy Deemed to be University</span>
          </span>
          <span className="font-mono tabular-nums text-[#8D95A5]">
            Developer Portfolio · 2027
          </span>
        </div>

        {/* Center Grand Split */}
        <div className="relative z-10 my-10 grid items-center gap-10 lg:my-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <p className="intro-rise intro-delay-1 bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400 bg-clip-text font-display text-lg font-medium tracking-tight text-transparent sm:text-xl lg:text-2xl">
              {PROFILE.shortRole}
            </p>

            {/* Interactive Letter-by-Letter Animated Name */}
            <h1
              aria-label={PROFILE.name}
              title="Hover or tap letters to interact"
              className="mt-4 select-none font-display text-[clamp(3rem,8.2vw,6.25rem)] font-bold leading-[1.14] tracking-[-0.03em]"
            >
              <span aria-hidden="true" className="block pb-1">
                {'Akhil'.split('').map((char, index) => {
                  const key = `first-${index}`;
                  const isBouncing = bouncedKeys.has(key);
                  return (
                    <span
                      key={key}
                      onClick={() => triggerBounce(key)}
                      className={`name-letter ${isBouncing ? 'name-letter-bounce' : ''}`}
                      style={
                        isBouncing
                          ? undefined
                          : {
                              animationDelay: `${100 + index * 55}ms, ${index * 120}ms`,
                            }
                      }
                    >
                      {char}
                    </span>
                  );
                })}
              </span>
              <span aria-hidden="true" className="block pb-3 pr-2">
                {'Padige'.split('').map((char, index) => {
                  const key = `last-${index}`;
                  const isBouncing = bouncedKeys.has(key);
                  return (
                    <span
                      key={key}
                      onClick={() => triggerBounce(key)}
                      className={`name-letter ${isBouncing ? 'name-letter-bounce' : ''}`}
                      style={
                        isBouncing
                          ? undefined
                          : {
                              animationDelay: `${360 + index * 55}ms, ${(index + 5) * 120}ms`,
                            }
                      }
                    >
                      {char}
                    </span>
                  );
                })}
              </span>
            </h1>

            <button
              type="button"
              onClick={triggerWave}
              className="intro-rise intro-delay-2 mt-1 text-xs text-[#8D95A5] transition-colors hover:text-blue-300"
            >
              Hover letters or click here to wave
            </button>

            <p className="intro-rise intro-delay-2 mt-5 max-w-xl text-base leading-relaxed text-[#C2C7D1] sm:text-lg lg:text-xl">
              {PROFILE.heroIntro}
            </p>

            {/* Interactive Focus Topic Switcher */}
            <div className="intro-rise intro-delay-3 mt-7">
              <div
                role="tablist"
                aria-label="Explore focus areas"
                className="flex flex-wrap gap-2"
              >
                {FOCUS_TOPICS.map((topic) => {
                  const isActive = topic.id === activeTopic.id;
                  return (
                    <button
                      key={topic.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onMouseEnter={() => setActiveTopicId(topic.id)}
                      onClick={() => setActiveTopicId(topic.id)}
                      className={`whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors duration-150 ${
                        isActive
                          ? topic.activeTabClass
                          : 'border-white/[0.1] bg-white/[0.02] text-[#A1A7B3] hover:border-white/25 hover:text-[#F4F5F7]'
                      }`}
                    >
                      {topic.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="intro-rise intro-delay-3 mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onEnterPortfolio()}
                className="inline-flex min-h-[48px] items-center gap-2.5 whitespace-nowrap rounded-xl bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 px-6 py-3 text-sm font-medium text-white shadow-[0_14px_36px_-12px_rgba(99,102,241,0.75)] transition-transform duration-150 hover:scale-[1.02] hover:opacity-95 active:scale-[0.98]"
              >
                <span>Explore Portfolio</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => onEnterPortfolio('projects')}
                className="inline-flex min-h-[48px] items-center gap-2 whitespace-nowrap rounded-xl border border-white/[0.16] bg-white/[0.03] px-5 py-3 text-sm font-medium text-[#F4F5F7] transition-colors duration-150 hover:border-blue-400/50 hover:bg-blue-500/[0.08]"
              >
                <span>View Projects</span>
              </button>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex min-h-[48px] items-center gap-2 whitespace-nowrap rounded-xl border border-transparent px-4 py-3 text-sm font-medium text-[#C2C7D1] transition-colors hover:text-purple-300"
              >
                <FileText className="h-4 w-4 text-purple-300" />
                <span>Resume</span>
              </button>
            </div>
          </div>

          {/* Interactive 3D Perspective Studio Visual Frame */}
          <div className="intro-rise intro-delay-3 lg:col-span-5">
            <div
              ref={cardRef}
              onPointerMove={handleCardPointerMove}
              onPointerLeave={handleCardPointerLeave}
              className="gradient-ring-hero rounded-[22px] p-px shadow-[0_32px_90px_-28px_rgba(79,70,229,0.52)] transition-transform duration-200 ease-out will-change-transform"
            >
              <div className="relative overflow-hidden rounded-[21px] bg-[#0B0E14] p-2">
                <ResilientImage
                  src={PROFILE.heroImage}
                  alt={PROFILE.heroImageAlt}
                  fallbackLabel={PROFILE.name}
                  aspectClassName="aspect-[4/3] lg:aspect-[4/4.2]"
                  className="rounded-2xl"
                  priority
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-2 rounded-2xl bg-gradient-to-t from-[#090A0D]/75 via-transparent to-transparent"
                />
                <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-4">
                  <p className={`text-xs font-medium ${activeTopic.accentClass}`}>
                    {activeTopic.label}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom quiet bar inside first viewport */}
        <div className="intro-rise intro-delay-4 relative z-10 flex flex-wrap items-center justify-between gap-5 border-t border-white/[0.08] pt-5 text-sm text-[#A1A7B3]">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-blue-300"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-purple-300"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#F4F5F7]"
            >
              <span>{PROFILE.email}</span>
              {copiedEmail ? (
                <Check className="h-3.5 w-3.5 text-emerald-400" />
              ) : (
                <Copy className="h-3.5 w-3.5 opacity-70" />
              )}
              {copiedEmail ? (
                <span className="text-xs text-emerald-400">Copied</span>
              ) : null}
            </button>
          </div>

          <a
            href="#intro-statement"
            className="inline-flex items-center gap-1.5 text-xs text-[#9AA2B0] transition-colors hover:text-[#F4F5F7]"
          >
            <span>Scroll to read intro</span>
            <ArrowDown className="h-3.5 w-3.5" />
          </a>
        </div>
      </section>

      {/* Dedicated Introduction Narrative & Chapter Portals */}
      <section
        id="intro-statement"
        aria-label="Introduction overview"
        className="relative z-10 border-t border-white/[0.08] bg-[#080A0F]/85 py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="font-mono text-xs tabular-nums tracking-wider text-blue-400">
                Introduction
              </p>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[#C2C7D1] sm:text-xl">
                As a first-year Computer Science (Data Science) student, I treat every concept as something to build with—turning coursework, workshops, and everyday campus problems into working applications across the web, automation, and AI.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6 border-t border-white/[0.08] pt-6 lg:col-span-4 lg:border-t-0 lg:border-l lg:border-white/[0.08] lg:pl-8 lg:pt-0">
              <button
                type="button"
                onClick={() => onEnterPortfolio('projects')}
                className="text-left transition-transform hover:-translate-y-0.5"
              >
                <p className="font-mono text-3xl font-semibold tabular-nums text-emerald-400">
                  {PROJECTS.length}
                </p>
                <p className="mt-1 text-xs text-[#A1A7B3]">
                  Featured Projects
                </p>
              </button>
              <button
                type="button"
                onClick={() => onEnterPortfolio('certifications')}
                className="text-left transition-transform hover:-translate-y-0.5"
              >
                <p className="font-mono text-3xl font-semibold tabular-nums text-amber-300">
                  {CERTIFICATIONS.length}
                </p>
                <p className="mt-1 text-xs text-[#A1A7B3]">
                  Verified Certificates
                </p>
              </button>
              <button
                type="button"
                onClick={() => onEnterPortfolio('about')}
                className="text-left transition-transform hover:-translate-y-0.5"
              >
                <p className="font-mono text-3xl font-semibold tabular-nums text-teal-400">
                  91.2%
                </p>
                <p className="mt-1 text-xs text-[#A1A7B3]">
                  Intermediate (Class 12)
                </p>
              </button>
              <button
                type="button"
                onClick={() => onEnterPortfolio('about')}
                className="text-left transition-transform hover:-translate-y-0.5"
              >
                <p className="font-mono text-3xl font-semibold tabular-nums text-blue-400">
                  9.7
                </p>
                <p className="mt-1 text-xs text-[#A1A7B3]">
                  Schooling Grade (Class 10)
                </p>
              </button>
            </div>
          </div>

          {/* Chapter Portals into the full portfolio */}
          <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CHAPTER_LINKS.map((chapter) => (
              <button
                key={chapter.id}
                type="button"
                onClick={() => onEnterPortfolio(chapter.id)}
                className={`bento-card bento-card-interactive group flex flex-col justify-between rounded-2xl p-6 text-left ${chapter.borderHover}`}
              >
                <div>
                  <span
                    className={`font-mono text-xs tabular-nums ${chapter.indexClass}`}
                  >
                    {chapter.index}
                  </span>
                  <h3
                    className={`mt-3 font-display text-lg font-semibold text-[#F4F5F7] transition-colors ${chapter.accentClass}`}
                  >
                    {chapter.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#9AA2B0]">
                    {chapter.subtitle}
                  </p>
                </div>
                <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-medium text-[#D4D8E0] transition-colors group-hover:text-white">
                  <span>Open section</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </button>
            ))}
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/[0.08] pt-8 sm:flex-row sm:items-center">
            <p className="text-sm text-[#9AA2B0]">
              Continue scrolling or jump straight to the next section.
            </p>
            <button
              type="button"
              onClick={() => onEnterPortfolio('about')}
              className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg bg-[#F4F5F7] px-5 py-2.5 text-sm font-medium text-[#090A0D] transition-colors hover:bg-gradient-to-r hover:from-blue-400 hover:to-purple-400"
            >
              <span>About & Education</span>
              <ArrowDown className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

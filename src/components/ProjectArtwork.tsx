import type { ProjectAccent } from '../data/portfolio';

interface ProjectArtworkProps {
  accent: ProjectAccent;
  title: string;
  logoUrl?: string;
  compact?: boolean;
}

export function ProjectArtwork({
  accent,
  title,
  logoUrl,
  compact = false,
}: ProjectArtworkProps) {
  const heightClass = compact ? 'h-48 sm:h-56' : 'h-48 sm:h-52 lg:h-full lg:min-h-[250px]';

  if (accent === 'moneyflow') {
    return (
      <div
        className={`relative overflow-hidden rounded-xl border border-emerald-400/20 bg-[radial-gradient(ellipse_75%_65%_at_50%_20%,rgba(16,185,129,0.18),transparent_72%),linear-gradient(145deg,#0B1210_0%,#090D0D_55%,#0C1714_100%)] ${heightClass}`}
      >
        {/* Subtle grid */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(rgba(52,211,153,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(52,211,153,0.06)_1px,transparent_1px)] bg-[size:32px_32px] opacity-60"
        />

        {/* Decorative flow curve & bar rhythm (no fake numbers) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 420 180"
          preserveAspectRatio="none"
          className="absolute inset-x-0 bottom-0 h-[70%] w-full opacity-80 transition-transform duration-500 ease-out group-hover:translate-y-[-4px]"
        >
          <defs>
            <linearGradient id="mf-area" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#10B981" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="mf-line" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#34D399" stopOpacity="0.2" />
              <stop offset="50%" stopColor="#6EE7B7" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#10B981" stopOpacity="0.35" />
            </linearGradient>
          </defs>
          {/* Quiet monthly bar silhouettes */}
          {[32, 74, 116, 158, 200, 242, 284, 326, 368].map((x, idx) => {
            const barHeights = [34, 52, 40, 68, 56, 86, 62, 96, 72];
            const h = barHeights[idx];
            return (
              <rect
                key={x}
                x={x}
                y={180 - h}
                width="16"
                height={h}
                rx="4"
                fill="#10B981"
                fillOpacity={idx === 7 ? 0.22 : 0.09}
              />
            );
          })}
          <path
            d="M0 152 C55 144, 90 118, 140 128 C195 138, 235 88, 290 98 C340 106, 375 62, 420 68 L420 180 L0 180 Z"
            fill="url(#mf-area)"
          />
          <path
            d="M0 152 C55 144, 90 118, 140 128 C195 138, 235 88, 290 98 C340 106, 375 62, 420 68"
            fill="none"
            stroke="url(#mf-line)"
            strokeWidth="2.2"
          />
          <circle cx="290" cy="98" r="4" fill="#6EE7B7" />
          <circle cx="290" cy="98" r="10" fill="#34D399" fillOpacity="0.2" />
        </svg>

        {/* Centered MoneyFlow real logo pedestal */}
        <div className="relative z-10 flex h-full w-full items-center justify-center p-6">
          <div className="flex flex-col items-center gap-3 transition-transform duration-300 ease-out group-hover:-translate-y-1">
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-emerald-400/35 bg-[#0A1311]/95 p-3 shadow-[0_18px_45px_-12px_rgba(16,185,129,0.5)] backdrop-blur-sm">
              {logoUrl ? (
                <img
                  src={logoUrl}
                  alt={`${title} logo`}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-contain"
                />
              ) : null}
            </div>
            <span className="rounded-md border border-emerald-400/20 bg-[#070E0C]/90 px-3 py-1 font-mono text-[11px] tracking-widest text-emerald-200 shadow-sm backdrop-blur-md">
              Budget · Categories · Insights
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (accent === 'events-hub') {
    return (
      <div
        className={`relative overflow-hidden rounded-xl border border-purple-400/20 bg-[radial-gradient(ellipse_65%_60%_at_25%_20%,rgba(168,85,247,0.18),transparent_70%),radial-gradient(ellipse_65%_60%_at_80%_85%,rgba(255,87,51,0.16),transparent_72%),linear-gradient(145deg,#110D18_0%,#0B0B11_55%,#180F0C_100%)] ${heightClass}`}
      >
        {/* Connected orbital hub geometry */}
        <svg
          aria-hidden="true"
          viewBox="0 0 320 220"
          className="absolute inset-0 h-full w-full opacity-75 transition-transform duration-700 ease-out group-hover:scale-[1.06]"
        >
          <circle
            cx="160"
            cy="96"
            r="64"
            fill="none"
            stroke="rgba(192,132,252,0.22)"
            strokeDasharray="4 6"
          />
          <circle
            cx="160"
            cy="96"
            r="98"
            fill="none"
            stroke="rgba(255,87,51,0.16)"
          />
          {/* Connector lines placed cleanly in upper/side orbit away from bottom caption */}
          <line x1="160" y1="96" x2="78" y2="52" stroke="rgba(192,132,252,0.28)" strokeWidth="1" />
          <line x1="160" y1="96" x2="246" y2="48" stroke="rgba(255,87,51,0.3)" strokeWidth="1" />
          <line x1="160" y1="96" x2="262" y2="112" stroke="rgba(192,132,252,0.24)" strokeWidth="1" />
          <line x1="160" y1="96" x2="62" y2="114" stroke="rgba(255,87,51,0.24)" strokeWidth="1" />
          <circle cx="78" cy="52" r="4.5" fill="#C084FC" />
          <circle cx="246" cy="48" r="5" fill="#FF5733" />
          <circle cx="262" cy="112" r="4" fill="#FB923C" />
          <circle cx="62" cy="114" r="4" fill="#A855F7" />
        </svg>

        {/* Centered Events Hub real vector logo pedestal */}
        <div className="relative z-10 flex h-full w-full items-center justify-center p-6">
          <div className="flex flex-col items-center gap-3 transition-transform duration-300 ease-out group-hover:-translate-y-1">
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-orange-400/35 bg-[#120E16]/95 p-3.5 shadow-[0_18px_45px_-12px_rgba(255,87,51,0.42)] backdrop-blur-sm">
              {logoUrl ? (
                <img
                  src={logoUrl}
                  alt={`${title} logo`}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-contain"
                />
              ) : null}
            </div>
            <span className="rounded-md border border-orange-400/20 bg-[#100C15]/90 px-3 py-1 font-mono text-[11px] tracking-widest text-orange-200 shadow-sm backdrop-blur-md">
              Events · Auth · Hosting
            </span>
          </div>
        </div>
      </div>
    );
  }

  // J.A.R.V.I.S. — Precision segmented radial AI core (electric blue & cyan)
  return (
    <div
      className={`relative overflow-hidden rounded-xl border border-cyan-400/25 bg-[radial-gradient(circle_at_50%_46%,rgba(34,211,238,0.20),rgba(14,165,233,0.08)_38%,transparent_72%),linear-gradient(155deg,#050B14_0%,#07101C_55%,#040A12_100%)] ${heightClass}`}
    >
      {/* Subtle architectural crosshair grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(rgba(56,189,248,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(56,189,248,0.045)_1px,transparent_1px)] bg-[size:40px_40px] opacity-65"
      />

      {/* Fine radial calibration arcs & rotating orbital rings */}
      <div className="relative flex h-full w-full flex-col items-center justify-center gap-3 p-5">
        <div className="relative flex h-36 w-36 items-center justify-center transition-transform duration-500 ease-out group-hover:scale-105 sm:h-40 sm:w-40">
          <svg
            aria-hidden="true"
            viewBox="0 0 200 200"
            className="h-full w-full"
          >
            <defs>
              <radialGradient id="jarvis-core-glow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#67E8F9" stopOpacity="0.95" />
                <stop offset="45%" stopColor="#0EA5E9" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#0284C7" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="jarvis-arc" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#67E8F9" />
                <stop offset="50%" stopColor="#38BDF8" />
                <stop offset="100%" stopColor="#3B82F6" />
              </linearGradient>
            </defs>

            {/* Ambient glow sphere */}
            <circle cx="100" cy="100" r="68" fill="url(#jarvis-core-glow)" opacity="0.55" />

            {/* Outer calibrated ring */}
            <g className="jarvis-ring-cw">
              <circle
                cx="100"
                cy="100"
                r="88"
                fill="none"
                stroke="rgba(56,189,248,0.28)"
                strokeWidth="1"
              />
              <circle
                cx="100"
                cy="100"
                r="88"
                fill="none"
                stroke="url(#jarvis-arc)"
                strokeWidth="2.5"
                strokeDasharray="62 122 38 110 48 172"
                strokeLinecap="round"
              />
              {[0, 90, 180, 270].map((deg) => (
                <line
                  key={deg}
                  x1="100"
                  y1="4"
                  x2="100"
                  y2="12"
                  stroke="#67E8F9"
                  strokeWidth="1.5"
                  strokeOpacity="0.7"
                  transform={`rotate(${deg} 100 100)`}
                />
              ))}
            </g>

            {/* Middle counter-rotating segmented ring */}
            <g className="jarvis-ring-ccw">
              <circle
                cx="100"
                cy="100"
                r="66"
                fill="none"
                stroke="rgba(103,232,249,0.2)"
                strokeWidth="1"
                strokeDasharray="4 6"
              />
              <path
                d="M100 34 A66 66 0 0 1 162 78"
                fill="none"
                stroke="#67E8F9"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <path
                d="M100 166 A66 66 0 0 1 38 122"
                fill="none"
                stroke="#3B82F6"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </g>

            {/* Inner precision ring */}
            <circle
              cx="100"
              cy="100"
              r="42"
              fill="rgba(7,16,28,0.75)"
              stroke="rgba(103,232,249,0.55)"
              strokeWidth="1.5"
            />

            {/* Minimal geometric hexagonal AI nucleus */}
            <polygon
              points="100,72 124,86 124,114 100,128 76,114 76,86"
              fill="rgba(14,165,233,0.16)"
              stroke="url(#jarvis-arc)"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <polygon
              points="100,84 114,92 114,108 100,116 86,108 86,92"
              fill="rgba(103,232,249,0.24)"
              stroke="#A5F3FC"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
            <circle cx="100" cy="100" r="5" fill="#E0F2FE" />
          </svg>
        </div>

        <span className="rounded-md border border-cyan-400/20 bg-[#060D16]/90 px-3 py-1 font-mono text-[11px] tracking-widest text-cyan-200 shadow-sm backdrop-blur-md">
          Voice · Automation · Local AI
        </span>
      </div>
    </div>
  );
}

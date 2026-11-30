import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  ShieldCheck,
  HardHat,
  Film,
} from 'lucide-react';
import { JOURNEY_STAGES, SITE_IMAGES } from '../data/siteData';
import { ResilientImage } from './ResilientImage';

const TIMELAPSE_VIDEO_PATH = '/assets/aistudio/videoplayback_5dd43eab.mp4';

export function PlotToHomeJourney() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [showVideoReel, setShowVideoReel] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  const stageCardY = useTransform(smoothProgress, [0, 0.5, 1], [28, 0, -18]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !autoPlay || showVideoReel) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % JOURNEY_STAGES.length);
    }, 3400);

    return () => window.clearInterval(timer);
  }, [autoPlay, showVideoReel]);

  const current = JOURNEY_STAGES[activeIndex];
  const progressPercent = ((activeIndex + 1) / JOURNEY_STAGES.length) * 100;

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#0B1D3A] py-24 sm:py-28 text-white"
    >
      <div className="architectural-grid absolute inset-0 opacity-35 pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12"
        >
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-wide text-[#7DD3FC] mb-2">
              Plot to Dream Home
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white [text-wrap:balance]">
              Watch an Empty Plot Transform Into Your Luxury Residence
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setShowVideoReel((prev) => !prev)}
              className={`inline-flex items-center gap-2 rounded-md border px-4 py-2.5 text-sm font-medium transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${
                showVideoReel
                  ? 'border-[#38BDF8] bg-[#38BDF8] text-[#061226] font-semibold'
                  : 'border-white/20 bg-white/5 text-white hover:bg-white/15'
              }`}
            >
              <Film className="h-4 w-4" />
              <span>{showVideoReel ? 'Back to 8-Stage Blueprint' : 'Watch Site Time-Lapse'}</span>
            </button>

            {!showVideoReel && (
              <button
                type="button"
                onClick={() => setAutoPlay((prev) => !prev)}
                className="inline-flex items-center gap-2 rounded-md border border-white/20 bg-white/5 px-4 py-2.5 text-sm font-medium text-white hover:bg-white/15 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
              >
                {autoPlay ? (
                  <>
                    <Pause className="h-4 w-4 text-[#38BDF8]" />
                    <span>Pause Journey</span>
                  </>
                ) : (
                  <>
                    <Play className="h-4 w-4 text-[#38BDF8]" />
                    <span>Auto-Play Stages</span>
                  </>
                )}
              </button>
            )}
          </div>
        </motion.div>

        {/* Horizontal 8-Stage Timeline Selector */}
        <div className="mb-10">
          <div className="relative mb-3 h-1 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full bg-[#38BDF8] transition-all duration-500 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          <div
            role="tablist"
            aria-label="Plot to dream home construction milestones"
            className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2"
          >
            {JOURNEY_STAGES.map((stage, idx) => {
              const isActive = idx === activeIndex && !showVideoReel;
              const isCompleted = idx < activeIndex && !showVideoReel;
              return (
                <button
                  key={stage.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setShowVideoReel(false);
                    setActiveIndex(idx);
                    setAutoPlay(false);
                  }}
                  className={`flex flex-col items-start rounded-lg border px-3 py-2.5 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${
                    isActive
                      ? 'border-[#38BDF8] bg-[#143666] text-white shadow-lg'
                      : isCompleted
                      ? 'border-white/15 bg-white/10 text-slate-200 hover:bg-white/15'
                      : 'border-white/10 bg-white/[0.03] text-slate-400 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <span
                    className={`font-mono-tabular text-xs font-semibold ${
                      isActive ? 'text-[#38BDF8]' : isCompleted ? 'text-[#BAE6FD]' : 'text-slate-400'
                    }`}
                  >
                    {stage.step}
                  </span>
                  <span className="mt-1 text-xs font-semibold leading-tight whitespace-nowrap truncate w-full">
                    {stage.shortLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Interactive Visualizer + Stage Details */}
        <motion.div
          style={{ y: stageCardY }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch will-change-transform"
        >
          {/* Visual Canvas (7 columns) */}
          <div className="lg:col-span-7 relative overflow-hidden rounded-xl border border-white/15 bg-[#061226] min-h-[340px] sm:min-h-[430px]">
            {showVideoReel ? (
              <video
                src={TIMELAPSE_VIDEO_PATH}
                controls
                autoPlay
                muted
                loop
                playsInline
                className="h-full w-full object-cover"
              />
            ) : (
              <>
            {/* Real Photographic Layers */}
            <div
              className="absolute inset-0 transition-opacity duration-700"
              style={{ opacity: activeIndex >= 3 && activeIndex <= 5 ? 0.85 : 0 }}
            >
              <ResilientImage
                src={SITE_IMAGES.siteConstruction}
                alt="Active grey structure and brickwork construction site"
                className="h-full w-full object-cover"
                fallbackTitle="Grey Structure Engineering"
              />
            </div>

            <div
              className="absolute inset-0 transition-opacity duration-700"
              style={{ opacity: activeIndex === 6 ? 0.9 : 0 }}
            >
              <ResilientImage
                src={SITE_IMAGES.elevation3D}
                alt="Complete exterior finishing and contemporary architectural elevation"
                className="h-full w-full object-cover"
                fallbackTitle="Architectural Finishing"
              />
            </div>

            <div
              className="absolute inset-0 transition-opacity duration-700"
              style={{ opacity: activeIndex === 7 ? 1 : 0 }}
            >
              <ResilientImage
                src={SITE_IMAGES.heroLuxuryVilla}
                alt="Final completed luxury home by A.M. BUILDERS"
                className="h-full w-full object-cover"
                fallbackTitle="Final Luxury Home"
              />
            </div>

            {/* Interactive Construction Site Stage Diagram (Stages 0-5 overlay, crisp blueprint transitions) */}
            <div
              className="absolute inset-0 transition-opacity duration-700 pointer-events-none"
              style={{ opacity: activeIndex <= 5 ? 1 : 0 }}
            >
              <svg
                viewBox="0 0 800 500"
                preserveAspectRatio="xMidYMid slice"
                className="h-full w-full"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="stageSky" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#071630" stopOpacity={activeIndex >= 3 ? '0.68' : '0.95'} />
                    <stop offset="100%" stopColor="#0B1D3A" stopOpacity={activeIndex >= 3 ? '0.82' : '0.98'} />
                  </linearGradient>
                  <pattern id="stageBricks" width="24" height="12" patternUnits="userSpaceOnUse">
                    <rect width="24" height="12" fill="rgba(226,232,240,0.18)" />
                    <path
                      d="M0 6 H24 M12 0 V6 M0 6 V12 M24 6 V12"
                      stroke="rgba(56,189,248,0.55)"
                      strokeWidth="0.9"
                    />
                  </pattern>
                </defs>

                <rect width="800" height="500" fill="url(#stageSky)" />

                {/* Horizon & Plot Soil Plane */}
                <path d="M 0 390 L 800 390 L 800 500 L 0 500 Z" fill="#091830" />
                <line x1="60" y1="390" x2="740" y2="390" stroke="#38BDF8" strokeWidth="1.5" strokeOpacity="0.6" />

                {/* Survey Stakes (Empty Plot Stage 0+) */}
                <g opacity={activeIndex === 0 ? 1 : 0.35}>
                  <line x1="150" y1="360" x2="150" y2="405" stroke="#38BDF8" strokeWidth="2.5" />
                  <circle cx="150" cy="356" r="4" fill="#38BDF8" />
                  <line x1="650" y1="360" x2="650" y2="405" stroke="#38BDF8" strokeWidth="2.5" />
                  <circle cx="650" cy="356" r="4" fill="#38BDF8" />
                  <line
                    x1="150"
                    y1="368"
                    x2="650"
                    y2="368"
                    stroke="#7DD3FC"
                    strokeWidth="1.2"
                    strokeDasharray="6 6"
                  />
                </g>

                {/* Stage 1: Excavation Trench & Excavator Arm */}
                <g
                  style={{
                    opacity: activeIndex >= 1 ? 1 : 0,
                    transition: 'opacity 450ms ease',
                  }}
                >
                  <rect
                    x="170"
                    y="388"
                    width="460"
                    height="36"
                    fill="#040D1C"
                    stroke="#38BDF8"
                    strokeWidth="1.5"
                    strokeDasharray={activeIndex === 1 ? '4 4' : 'none'}
                  />
                  {activeIndex === 1 && (
                    <g stroke="#F59E0B" strokeWidth="3" fill="none">
                      <rect x="65" y="346" width="52" height="30" rx="4" fill="#0F294E" />
                      <rect x="60" y="376" width="62" height="12" rx="6" fill="#334155" stroke="#94A3B8" strokeWidth="1.5" />
                      <polyline points="115,356 165,310 210,368" />
                      <path d="M 205 368 L 225 368 L 218 386 L 202 382 Z" fill="#F59E0B" />
                    </g>
                  )}
                </g>

                {/* Stage 2: Reinforced Concrete Foundation & Rebar */}
                <g
                  style={{
                    opacity: activeIndex >= 2 ? 1 : 0,
                    transition: 'opacity 450ms ease',
                  }}
                >
                  <rect
                    x="175"
                    y="374"
                    width="450"
                    height="24"
                    fill="#1E3A63"
                    stroke="#7DD3FC"
                    strokeWidth="1.8"
                  />
                  {[195, 295, 400, 505, 600].map((x) => (
                    <g key={x} stroke="#38BDF8" strokeWidth="2">
                      <line x1={x} y1="374" x2={x} y2="338" />
                      <line x1={x + 8} y1="374" x2={x + 8} y2="338" />
                    </g>
                  ))}
                </g>

                {/* Stage 3: Grey Structure RCC Columns & Beams */}
                <g
                  style={{
                    opacity: activeIndex >= 3 ? 1 : 0,
                    transition: 'opacity 450ms ease',
                  }}
                >
                  {[192, 292, 397, 502, 597].map((x) => (
                    <rect
                      key={x}
                      x={x}
                      y={activeIndex >= 5 ? 148 : 246}
                      width="14"
                      height={activeIndex >= 5 ? 226 : 128}
                      fill="#0F294E"
                      stroke="#7DD3FC"
                      strokeWidth="1.6"
                      style={{ transition: 'all 500ms ease' }}
                    />
                  ))}
                  <rect
                    x="185"
                    y="246"
                    width="435"
                    height="14"
                    fill="#1B3D75"
                    stroke="#38BDF8"
                    strokeWidth="1.6"
                  />
                </g>

                {/* Stage 4: Brickwork Masonry */}
                <g
                  style={{
                    opacity: activeIndex >= 4 ? 1 : 0,
                    transition: 'opacity 450ms ease',
                  }}
                >
                  <rect
                    x="206"
                    y="260"
                    width="390"
                    height="114"
                    fill="url(#stageBricks)"
                    stroke="#BAE6FD"
                    strokeWidth="1.2"
                  />
                </g>

                {/* Stage 5: Upper Storey Roof & Pillars */}
                <g
                  style={{
                    opacity: activeIndex >= 5 ? 1 : 0,
                    transition: 'opacity 450ms ease',
                  }}
                >
                  <rect
                    x="206"
                    y="162"
                    width="390"
                    height="84"
                    fill="url(#stageBricks)"
                    stroke="#BAE6FD"
                    strokeWidth="1.2"
                  />
                  <rect
                    x="180"
                    y="142"
                    width="445"
                    height="20"
                    fill="#0F294E"
                    stroke="#38BDF8"
                    strokeWidth="2"
                  />
                </g>

                {/* Site Engineers & Crew Silhouettes */}
                <g transform="translate(88, 344)" opacity={activeIndex >= 0 ? 1 : 0}>
                  <circle cx="12" cy="10" r="6" fill="#FFFFFF" />
                  <path d="M 3 44 L 6 18 L 18 18 L 21 44 Z" fill="#38BDF8" />
                  <rect x="24" y="18" width="16" height="10" fill="#FFFFFF" opacity="0.9" />
                </g>
              </svg>
            </div>

            {/* Bottom Image Scrim + Stage Caption */}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#061226]/95 via-[#061226]/70 to-transparent p-5 sm:p-6">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="font-mono-tabular text-xs text-[#7DD3FC]">
                    Stage {current.step} of 08
                  </p>
                  <p className="font-display text-lg sm:text-xl font-bold text-white">
                    {current.title}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveIndex((prev) =>
                        prev === 0 ? JOURNEY_STAGES.length - 1 : prev - 1
                      );
                      setAutoPlay(false);
                    }}
                    aria-label="Previous construction stage"
                    className="flex h-10 w-10 items-center justify-center rounded-md border border-white/20 bg-white/10 text-white hover:bg-white/20 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveIndex((prev) => (prev + 1) % JOURNEY_STAGES.length);
                      setAutoPlay(false);
                    }}
                    aria-label="Next construction stage"
                    className="flex h-10 w-10 items-center justify-center rounded-md border border-white/20 bg-white/10 text-white hover:bg-white/20 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
              </>
            )}
          </div>

          {/* Engineering Brief Panel (5 columns) */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-xl border border-white/15 bg-[#112A54]/75 p-6 sm:p-8">
            <div>
              <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#38BDF8]/15 text-[#38BDF8]">
                    <HardHat className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-[#7DD3FC]">Active Phase Brief</p>
                    <p className="font-display text-lg font-bold text-white">
                      {current.shortLabel}
                    </p>
                  </div>
                </div>
                <span className="font-mono-tabular text-2xl font-bold text-white/35">
                  {current.step}
                </span>
              </div>

              <p className="mt-6 text-base text-slate-200 leading-relaxed">
                {current.phaseSummary}
              </p>

              <div className="mt-6 space-y-4">
                <div className="rounded-lg bg-[#0B1D3A]/80 border border-white/10 p-4">
                  <p className="text-xs font-semibold text-[#7DD3FC] mb-1">
                    Engineering Focus
                  </p>
                  <p className="text-sm text-slate-200 leading-relaxed">
                    {current.engineeringFocus}
                  </p>
                </div>

                <div className="rounded-lg bg-[#0B1D3A]/80 border border-white/10 p-4">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#7DD3FC] mb-1">
                    <ShieldCheck className="h-4 w-4" />
                    <span>Trust Our Engineers Checkpoint</span>
                  </div>
                  <p className="text-sm text-slate-200 leading-relaxed">
                    {current.inspectionNote}
                  </p>
                </div>
              </div>

              <div className="mt-6">
                <p className="text-xs font-medium text-slate-400 mb-2">
                  Phase Materials &amp; Methods
                </p>
                <div className="flex flex-wrap items-center gap-2 text-sm text-slate-100">
                  {current.materials.map((mat, idx) => (
                    <span key={mat} className="inline-flex items-center gap-2">
                      <span>{mat}</span>
                      {idx < current.materials.length - 1 && (
                        <span aria-hidden="true" className="text-[#38BDF8]">
                          ·
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 border-t border-white/10 pt-5 flex items-center justify-between gap-4">
              <span className="text-xs text-slate-300">Ready to start from your plot?</span>
              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 rounded-md bg-[#38BDF8] px-4 py-2 text-sm font-semibold text-[#061226] hover:bg-[#7DD3FC] transition-colors whitespace-nowrap"
              >
                <span>Book Plot Inspection</span>
                <ChevronRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import {
  ArrowRight,
  PhoneCall,
  RotateCcw,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Film,
  Layers,
} from 'lucide-react';
import { SITE_IMAGES } from '../data/siteData';
import { ResilientImage } from './ResilientImage';

interface TimelapseStage {
  id: number;
  label: string;
  caption: string;
}

const HERO_VIDEO_PATH = '/assets/aistudio/videoplayback_5dd43eab.mp4';

const TIMELAPSE_STAGES: TimelapseStage[] = [
  { id: 0, label: '01. Empty Plot', caption: 'Surveying ground levels & plot boundaries' },
  { id: 1, label: '02. Foundation', caption: 'Excavation, steel rebar cages & concrete footings' },
  { id: 2, label: '03. Rising Walls', caption: 'Engineers & masons raising pillars & brick courses' },
  { id: 3, label: '04. Grey Structure', caption: 'Two-storey RCC framing & roof slab completion' },
  { id: 4, label: '05. Finishing', caption: 'Glazing, doors, plaster & architectural lighting' },
  { id: 5, label: '06. Dream Home', caption: 'Completed luxury residence ready for handover' },
];

export function HeroSection() {
  const [heroMode, setHeroMode] = useState<'video' | 'stages'>('video');
  const [stageIndex, setStageIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [videoPlaying, setVideoPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const { scrollY } = useScroll();
  const smoothScrollY = useSpring(scrollY, { stiffness: 120, damping: 24, mass: 0.4 });
  const backgroundParallax = useTransform(smoothScrollY, [0, 800], [0, 110]);
  const backgroundScale = useTransform(smoothScrollY, [0, 800], [1.02, 1.1]);
  const contentParallax = useTransform(smoothScrollY, [0, 600], [0, -36]);
  const contentOpacity = useTransform(smoothScrollY, [0, 520], [1, 0.25]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setStageIndex(5);
      setIsPlaying(false);
      return;
    }

    if (heroMode !== 'stages' || !isPlaying) return;

    const durations = [1500, 1600, 1800, 2000, 1700, 3800];
    const timer = window.setTimeout(() => {
      setStageIndex((prev) => (prev + 1) % TIMELAPSE_STAGES.length);
    }, durations[stageIndex]);

    return () => window.clearTimeout(timer);
  }, [stageIndex, isPlaying, heroMode]);

  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl) return;
    if (heroMode === 'video' && videoPlaying) {
      videoEl.play().catch(() => {
        // Ignore autoplay restrictions if encountered
      });
    } else {
      videoEl.pause();
    }
  }, [heroMode, videoPlaying]);

  const handleReplay = () => {
    if (heroMode === 'video') {
      if (videoRef.current) {
        videoRef.current.currentTime = 0;
        videoRef.current.play().catch(() => {});
        setVideoPlaying(true);
      }
      return;
    }
    setStageIndex(0);
    setIsPlaying(true);
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
    }
    setIsMuted((prev) => !prev);
  };

  return (
    <section
      id="top"
      className="relative min-h-screen w-full overflow-hidden bg-[#061226] text-white pt-16 flex flex-col justify-between"
    >
      {/* Animated Scroll-Parallax Background Canvas */}
      <motion.div
        style={{ y: backgroundParallax, scale: backgroundScale }}
        className="absolute inset-0 pointer-events-none select-none will-change-transform"
      >
        {/* Live Construction Time-Lapse Video Layer */}
        <div
          className="absolute inset-0 transition-opacity duration-700"
          style={{ opacity: heroMode === 'video' ? 1 : 0 }}
        >
          <video
            ref={videoRef}
            src={HERO_VIDEO_PATH}
            poster={SITE_IMAGES.heroLuxuryVilla}
            autoPlay
            muted={isMuted}
            loop
            playsInline
            preload="auto"
            className="h-full w-full object-cover object-center"
          />
        </div>

        {/* Interactive Stage Time-Lapse Layers */}
        <div
          className="absolute inset-0 transition-opacity duration-700"
          style={{ opacity: heroMode === 'stages' ? 1 : 0 }}
        >
          {/* Base Completed Luxury Villa Layer */}
          <div
            className="absolute inset-0 transition-opacity duration-1000"
            style={{
              opacity: stageIndex === 5 ? 1 : stageIndex === 4 ? 0.52 : 0.14,
            }}
          >
            <ResilientImage
              src={SITE_IMAGES.heroLuxuryVilla}
              alt="Luxury modern double-storey house constructed by A.M. BUILDERS"
              loading="eager"
              className="h-full w-full object-cover object-center scale-[1.03]"
              fallbackTitle="A.M. BUILDERS Luxury Residence"
            />
          </div>

          {/* Real Construction Site Grey Structure Photo Layer */}
          <div
            className="absolute inset-0 transition-opacity duration-900"
            style={{
              opacity: stageIndex === 3 ? 0.9 : stageIndex === 2 ? 0.48 : stageIndex === 4 ? 0.35 : 0,
            }}
          >
            <ResilientImage
              src={SITE_IMAGES.siteConstruction}
              alt="Active residential grey structure construction site with engineers and masonry workers"
              loading="eager"
              className="h-full w-full object-cover object-center"
              fallbackTitle="Active Structural Engineering Site"
            />
          </div>

          {/* Interactive Architectural SVG Time-Lapse Overlay */}
          <div
            className="absolute inset-0 transition-opacity duration-700"
            style={{ opacity: stageIndex === 5 ? 0 : 1 }}
          >
            <svg
              viewBox="0 0 1440 820"
              preserveAspectRatio="xMidYMid slice"
              className="h-full w-full"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="heroSkyGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#071630" stopOpacity="0.92" />
                  <stop offset="65%" stopColor="#0F294E" stopOpacity="0.68" />
                  <stop offset="100%" stopColor="#061226" stopOpacity="0.95" />
                </linearGradient>
                <pattern id="brickCourse" width="28" height="14" patternUnits="userSpaceOnUse">
                  <rect width="28" height="14" fill="rgba(226, 232, 240, 0.16)" />
                  <path
                    d="M 0 7 L 28 7 M 14 0 L 14 7 M 0 7 L 0 14 M 28 7 L 28 14"
                    stroke="rgba(56, 189, 248, 0.45)"
                    strokeWidth="0.9"
                  />
                </pattern>
              </defs>

              <rect
                width="1440"
                height="820"
                fill="url(#heroSkyGrad)"
                style={{
                  opacity: stageIndex <= 2 ? 0.85 : 0.35,
                  transition: 'opacity 700ms ease',
                }}
              />

              <g
                style={{
                  opacity: stageIndex <= 1 ? 0.85 : 0.2,
                  transition: 'opacity 700ms ease',
                }}
              >
                <path
                  d="M 160 660 L 1340 660 M 220 710 L 1380 710 M 280 610 L 1280 610"
                  stroke="#38BDF8"
                  strokeWidth="1"
                  strokeDasharray="6 6"
                  strokeOpacity="0.45"
                />
                <g stroke="#38BDF8" strokeWidth="2">
                  <line x1="680" y1="620" x2="680" y2="665" />
                  <circle cx="680" cy="617" r="4" fill="#38BDF8" />
                  <line x1="1260" y1="620" x2="1260" y2="665" />
                  <circle cx="1260" cy="617" r="4" fill="#38BDF8" />
                </g>
              </g>

              <g
                style={{
                  opacity: stageIndex >= 1 && stageIndex <= 4 ? 1 : 0,
                  transform: stageIndex >= 1 ? 'translateY(0)' : 'translateY(30px)',
                  transition: 'all 600ms cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              >
                <rect
                  x="690"
                  y="632"
                  width="560"
                  height="28"
                  fill="#1E3A63"
                  stroke="#38BDF8"
                  strokeWidth="1.5"
                />
                {[710, 810, 930, 1060, 1210].map((xPos) => (
                  <g key={xPos} stroke="#7DD3FC" strokeWidth="1.8">
                    <line x1={xPos} y1="632" x2={xPos} y2="598" />
                    <line x1={xPos + 8} y1="632" x2={xPos + 8} y2="598" />
                  </g>
                ))}
              </g>

              <g
                style={{
                  opacity: stageIndex >= 2 && stageIndex <= 4 ? 1 : 0,
                  transition: 'opacity 500ms ease',
                }}
              >
                <g stroke="#BAE6FD" strokeWidth="2" opacity="0.65">
                  <line x1="1290" y1="660" x2="1290" y2="175" strokeWidth="4" />
                  <line x1="1110" y1="195" x2="1365" y2="195" strokeWidth="3" />
                  <line x1="1290" y1="175" x2="1130" y2="195" strokeWidth="1.4" />
                  <line x1="1155" y1="195" x2="1155" y2="275" strokeDasharray="4 3" />
                </g>

                <rect
                  x="710"
                  y="460"
                  width="515"
                  height="172"
                  fill="url(#brickCourse)"
                  stroke="#38BDF8"
                  strokeWidth="1.5"
                  style={{
                    transformOrigin: 'bottom',
                    transform: stageIndex >= 2 ? 'scaleY(1)' : 'scaleY(0)',
                    transition: 'transform 650ms cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                />

                {[708, 825, 965, 1095, 1215].map((colX) => (
                  <rect
                    key={colX}
                    x={colX}
                    y={stageIndex >= 3 ? 280 : 445}
                    width="14"
                    height={stageIndex >= 3 ? 352 : 187}
                    fill="#0F294E"
                    stroke="#7DD3FC"
                    strokeWidth="1.5"
                    style={{ transition: 'all 650ms cubic-bezier(0.16, 1, 0.3, 1)' }}
                  />
                ))}

                <g transform="translate(620, 595)">
                  <circle cx="14" cy="10" r="6" fill="#38BDF8" />
                  <path d="M 4 38 L 8 18 L 20 18 L 24 38 Z" fill="#E0F2FE" opacity="0.9" />
                  <rect x="26" y="20" width="16" height="10" fill="#FFFFFF" opacity="0.85" />
                </g>
                <g transform="translate(765, 422)">
                  <circle cx="12" cy="10" r="5.5" fill="#F59E0B" />
                  <path d="M 3 36 L 7 17 L 17 17 L 21 36 Z" fill="#BAE6FD" opacity="0.85" />
                </g>
              </g>

              <g
                style={{
                  opacity: stageIndex >= 3 && stageIndex <= 4 ? 1 : 0,
                  transform: stageIndex >= 3 ? 'translateY(0)' : 'translateY(24px)',
                  transition: 'all 650ms cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              >
                <rect
                  x="695"
                  y="445"
                  width="555"
                  height="16"
                  fill="#1B3D75"
                  stroke="#7DD3FC"
                  strokeWidth="1.5"
                />
                <rect
                  x="725"
                  y="285"
                  width="495"
                  height="160"
                  fill="url(#brickCourse)"
                  stroke="#38BDF8"
                  strokeWidth="1.5"
                />
                <rect
                  x="690"
                  y="266"
                  width="560"
                  height="20"
                  fill="#0F294E"
                  stroke="#38BDF8"
                  strokeWidth="1.8"
                />
              </g>

              <g
                style={{
                  opacity: stageIndex === 4 ? 1 : 0,
                  transition: 'opacity 600ms ease',
                }}
              >
                <rect
                  x="755"
                  y="315"
                  width="175"
                  height="105"
                  fill="rgba(56, 189, 248, 0.25)"
                  stroke="#E0F2FE"
                  strokeWidth="2.5"
                />
                <rect
                  x="985"
                  y="315"
                  width="205"
                  height="105"
                  fill="rgba(253, 224, 71, 0.2)"
                  stroke="#E0F2FE"
                  strokeWidth="2.5"
                />
                <rect
                  x="760"
                  y="482"
                  width="140"
                  height="148"
                  fill="rgba(253, 224, 71, 0.22)"
                  stroke="#FFFFFF"
                  strokeWidth="2.5"
                />
                <rect
                  x="960"
                  y="482"
                  width="225"
                  height="120"
                  fill="rgba(56, 189, 248, 0.25)"
                  stroke="#FFFFFF"
                  strokeWidth="2.5"
                />
                <rect
                  x="700"
                  y="412"
                  width="540"
                  height="32"
                  fill="rgba(224, 242, 254, 0.2)"
                  stroke="#BAE6FD"
                  strokeWidth="1.5"
                />
              </g>
            </svg>
          </div>
        </div>

        {/* Measured Navy Gradient Scrim for 7:1+ Text Contrast */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#061226]/95 via-[#0B1D3A]/80 to-[#0B1D3A]/35"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#061226] via-transparent to-[#061226]/65"
          aria-hidden="true"
        />
      </motion.div>

      {/* Main Hero Content Frame with Smooth Scroll Drift */}
      <motion.div
        style={{ y: contentParallax, opacity: contentOpacity }}
        className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-center px-4 sm:px-6 lg:px-8 py-16 md:py-24 will-change-transform"
      >
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-medium text-[#BAE6FD] tracking-wide mb-5"
          >
            <span>A.M. BUILDERS</span>
            <span aria-hidden="true">·</span>
            <span>Home Construction Company</span>
            <span aria-hidden="true">·</span>
            <span>Your Home is Safe with Us</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-3xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight text-white leading-[1.08] [text-wrap:balance]"
          >
            BUILDING YOUR DREAMS, ONE BRICK AT A TIME.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 max-w-2xl text-base sm:text-lg text-slate-200 leading-relaxed"
          >
            From empty plots to extraordinary homes. We turn your construction dreams into reality
            with quality, trust and expert engineering.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-[#38BDF8] px-6 py-3.5 text-sm sm:text-base font-semibold text-[#061226] hover:bg-[#7DD3FC] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>Explore Our Projects</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-white/30 bg-white/10 backdrop-blur-sm px-6 py-3.5 text-sm sm:text-base font-semibold text-white hover:bg-white/20 transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
            >
              <PhoneCall className="w-4 h-4 text-[#38BDF8]" />
              <span>Get Free Consultation</span>
            </a>
          </motion.div>

          {/* Brand Promises Strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.36 }}
            className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-white/15 pt-6 max-w-2xl"
          >
            <div>
              <p className="text-xs font-medium text-[#7DD3FC]">Brand Promise</p>
              <p className="mt-0.5 font-display text-sm font-semibold text-white">
                Trust Our Engineers
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-[#7DD3FC]">Execution Standard</p>
              <p className="mt-0.5 font-display text-sm font-semibold text-white">
                Quality You Can Trust
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-[#7DD3FC]">Client Assurance</p>
              <p className="mt-0.5 font-display text-sm font-semibold text-white">
                Your Home is Safe with Us
              </p>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Interactive Construction Time-Lapse Control Bar */}
      <div className="relative z-10 border-t border-white/10 bg-[#061226]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-col lg:flex-row lg:items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 py-3.5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="min-w-0">
              <p className="text-xs font-medium text-[#7DD3FC]">
                {heroMode === 'video'
                  ? 'Live Construction Time-Lapse Reel'
                  : `Architectural Stage · ${TIMELAPSE_STAGES[stageIndex].label}`}
              </p>
              <p className="text-xs sm:text-sm text-slate-200 truncate">
                {heroMode === 'video'
                  ? 'Fast-motion multi-storey structural rise from foundation to facade'
                  : TIMELAPSE_STAGES[stageIndex].caption}
              </p>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() =>
                  heroMode === 'video'
                    ? setVideoPlaying((prev) => !prev)
                    : setIsPlaying((prev) => !prev)
                }
                aria-label={
                  (heroMode === 'video' ? videoPlaying : isPlaying)
                    ? 'Pause time-lapse'
                    : 'Play time-lapse'
                }
                className="inline-flex h-9 w-9 items-center justify-center rounded border border-white/15 bg-white/5 text-white hover:bg-white/15 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
              >
                {(heroMode === 'video' ? videoPlaying : isPlaying) ? (
                  <Pause className="h-3.5 w-3.5" />
                ) : (
                  <Play className="h-3.5 w-3.5" />
                )}
              </button>

              {heroMode === 'video' && (
                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={isMuted ? 'Unmute time-lapse audio' : 'Mute time-lapse audio'}
                  className="inline-flex h-9 w-9 items-center justify-center rounded border border-white/15 bg-white/5 text-white hover:bg-white/15 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
                >
                  {isMuted ? (
                    <VolumeX className="h-3.5 w-3.5" />
                  ) : (
                    <Volume2 className="h-3.5 w-3.5 text-[#38BDF8]" />
                  )}
                </button>
              )}

              <button
                type="button"
                onClick={handleReplay}
                aria-label="Replay construction time-lapse"
                className="inline-flex h-9 items-center gap-1.5 rounded border border-white/15 bg-white/5 px-2.5 text-xs font-medium text-white hover:bg-white/15 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Replay</span>
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Switch between Real Video Time-Lapse and 6-Stage Plot-to-Home */}
            <div className="flex items-center gap-1 rounded-md border border-white/15 bg-white/5 p-1">
              <button
                type="button"
                onClick={() => setHeroMode('video')}
                className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                  heroMode === 'video'
                    ? 'bg-[#38BDF8] text-[#061226] font-semibold'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <Film className="h-3.5 w-3.5" />
                <span>Time-Lapse Video</span>
              </button>
              <button
                type="button"
                onClick={() => setHeroMode('stages')}
                className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                  heroMode === 'stages'
                    ? 'bg-[#38BDF8] text-[#061226] font-semibold'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <Layers className="h-3.5 w-3.5" />
                <span>6-Stage Reveal</span>
              </button>
            </div>

            {heroMode === 'stages' && (
              <div
                role="tablist"
                aria-label="Time-lapse construction stages"
                className="grid grid-cols-3 sm:grid-cols-6 gap-1.5"
              >
                {TIMELAPSE_STAGES.map((stage, idx) => {
                  const active = idx === stageIndex;
                  return (
                    <button
                      key={stage.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => {
                        setStageIndex(idx);
                        setIsPlaying(false);
                      }}
                      className={`rounded px-2.5 py-1.5 text-left text-xs font-medium whitespace-nowrap truncate transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${
                        active
                          ? 'bg-[#38BDF8] text-[#061226] font-semibold'
                          : 'bg-white/5 text-slate-300 hover:bg-white/15 hover:text-white'
                      }`}
                    >
                      {stage.label}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Maximize2, X, Check, ArrowRight } from 'lucide-react';
import {
  PORTFOLIO_PROJECTS,
  PortfolioCategory,
  PortfolioProject,
} from '../data/siteData';
import { ResilientImage } from './ResilientImage';

const FILTER_CATEGORIES: PortfolioCategory[] = [
  'All',
  'Luxury Houses',
  'Double-Storey & Villas',
  'Residential & Commercial',
  'Renovation & Interiors',
  '3D Elevations',
];

function BlueprintVisualPlate({ variant }: { variant: 'cad-blueprint' | 'elevation-wireframe' }) {
  if (variant === 'cad-blueprint') {
    return (
      <div className="relative h-full w-full bg-[#091A36] p-6 flex items-center justify-center overflow-hidden">
        <div className="architectural-grid absolute inset-0 opacity-65" />
        <svg viewBox="0 0 520 340" className="relative w-full h-full max-h-[260px]" aria-hidden="true">
          <rect x="40" y="30" width="440" height="280" fill="none" stroke="#38BDF8" strokeWidth="2.2" />
          {/* Exterior & Interior Partition Walls */}
          <rect x="52" y="42" width="180" height="130" fill="rgba(56,189,248,0.08)" stroke="#BAE6FD" strokeWidth="1.5" />
          <rect x="232" y="42" width="120" height="130" fill="rgba(56,189,248,0.05)" stroke="#BAE6FD" strokeWidth="1.5" />
          <rect x="352" y="42" width="116" height="130" fill="rgba(56,189,248,0.08)" stroke="#BAE6FD" strokeWidth="1.5" />
          <rect x="52" y="172" width="240" height="126" fill="rgba(56,189,248,0.06)" stroke="#BAE6FD" strokeWidth="1.5" />
          <rect x="292" y="172" width="176" height="126" fill="rgba(56,189,248,0.1)" stroke="#BAE6FD" strokeWidth="1.5" />
          {/* Structural Column Grid Nodes */}
          {[52, 232, 352, 468].map((x) =>
            [42, 172, 298].map((y) => (
              <rect key={`${x}-${y}`} x={x - 4} y={y - 4} width="8" height="8" fill="#38BDF8" />
            ))
          )}
          {/* Dimension Lines */}
          <line x1="40" y1="16" x2="480" y2="16" stroke="#7DD3FC" strokeWidth="1" strokeDasharray="4 4" />
          <line x1="22" y1="30" x2="22" y2="310" stroke="#7DD3FC" strokeWidth="1" strokeDasharray="4 4" />
          {/* Door Swing Arcs */}
          <path d="M 232 140 A 28 28 0 0 1 260 168" fill="none" stroke="#38BDF8" strokeWidth="1.2" />
          <path d="M 292 210 A 28 28 0 0 0 320 238" fill="none" stroke="#38BDF8" strokeWidth="1.2" />
          {/* Staircase Treads */}
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <line
              key={i}
              x1={250 + i * 12}
              y1="52"
              x2={250 + i * 12}
              y2="112"
              stroke="#BAE6FD"
              strokeWidth="1.2"
            />
          ))}
        </svg>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full bg-[#0B1D3A] p-6 flex items-center justify-center overflow-hidden">
      <div className="architectural-grid absolute inset-0 opacity-60" />
      <svg viewBox="0 0 520 340" className="relative w-full h-full max-h-[260px]" aria-hidden="true">
        {/* Ground Datum */}
        <line x1="25" y1="285" x2="495" y2="285" stroke="#38BDF8" strokeWidth="2" />
        {/* Ground Floor Elevation */}
        <rect x="70" y="185" width="380" height="100" fill="rgba(255,255,255,0.06)" stroke="#BAE6FD" strokeWidth="1.8" />
        {/* Cantilever Upper Volume */}
        <rect x="120" y="88" width="290" height="97" fill="rgba(56,189,248,0.12)" stroke="#FFFFFF" strokeWidth="2" />
        {/* Pergola & Roof Overhang */}
        <line x1="95" y1="88" x2="430" y2="88" stroke="#38BDF8" strokeWidth="3.5" />
        <line x1="120" y1="185" x2="455" y2="185" stroke="#38BDF8" strokeWidth="2.5" />
        {/* Curtain Glazing */}
        <rect x="148" y="106" width="135" height="62" fill="rgba(56,189,248,0.2)" stroke="#E0F2FE" strokeWidth="1.4" />
        <rect x="305" y="106" width="84" height="62" fill="rgba(56,189,248,0.2)" stroke="#E0F2FE" strokeWidth="1.4" />
        <rect x="95" y="206" width="110" height="79" fill="rgba(56,189,248,0.16)" stroke="#E0F2FE" strokeWidth="1.4" />
        <rect x="240" y="206" width="175" height="60" fill="rgba(56,189,248,0.16)" stroke="#E0F2FE" strokeWidth="1.4" />
        {/* Elevation Level Datum Markers */}
        <line x1="40" y1="88" x2="110" y2="88" stroke="#7DD3FC" strokeWidth="1" strokeDasharray="4 4" />
        <line x1="40" y1="185" x2="110" y2="185" stroke="#7DD3FC" strokeWidth="1" strokeDasharray="4 4" />
      </svg>
    </div>
  );
}

export function PortfolioSection() {
  const [selectedCategory, setSelectedCategory] = useState<PortfolioCategory>('All');
  const [activeProject, setActiveProject] = useState<PortfolioProject | null>(null);

  const filteredProjects =
    selectedCategory === 'All'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === selectedCategory);

  const handleConsultProject = () => {
    setActiveProject(null);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="projects" className="bg-[#F4F6FA] py-24 sm:py-28 border-b border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header & Category Filter Controls */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12"
        >
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-wide text-[#0284C7] mb-2">
              Project Portfolio
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1D3A] [text-wrap:balance]">
              Architectural Showcase &amp; Construction Gallery
            </h2>
          </div>

          {/* Interactive Category Filter Buttons */}
          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1.5 rounded-lg bg-white p-1.5 border border-slate-200"
          >
            {FILTER_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-md px-3.5 py-2 text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${
                    active
                      ? 'bg-[#0B1D3A] text-white'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-[#0B1D3A]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Project Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => {
              const isFeaturedWide = selectedCategory === 'All' && idx === 0;
              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => setActiveProject(project)}
                  className={`group cursor-pointer overflow-hidden rounded-xl border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#0284C7]/40 hover:shadow-[0_18px_40px_rgba(11,29,58,0.08)] ${
                    isFeaturedWide ? 'md:col-span-2' : ''
                  }`}
                >
                  <div
                    className={`relative w-full overflow-hidden bg-[#0B1D3A] ${
                      isFeaturedWide ? 'aspect-[16/9] md:aspect-[21/10]' : 'aspect-[4/3]'
                    }`}
                  >
                    {project.visualType === 'photo' && project.image ? (
                      <ResilientImage
                        src={project.image}
                        alt={project.imageAlt}
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        fallbackTitle={project.title}
                      />
                    ) : (
                      <BlueprintVisualPlate
                        variant={
                          project.visualType === 'cad-blueprint'
                            ? 'cad-blueprint'
                            : 'elevation-wireframe'
                        }
                      />
                    )}

                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#061226]/80 via-[#061226]/10 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95"
                      aria-hidden="true"
                    />

                    <div className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-md bg-white/90 text-[#0B1D3A] opacity-0 transition-all duration-200 group-hover:opacity-100">
                      <Maximize2 className="h-4 w-4" />
                    </div>

                    <div className="absolute bottom-5 left-5 right-5">
                      <p className="text-xs font-medium text-[#7DD3FC]">
                        <span>{project.typeTag}</span>
                        <span aria-hidden="true"> · </span>
                        <span>{project.scope}</span>
                      </p>
                      <h3 className="mt-1 font-display text-lg sm:text-xl font-bold text-white leading-snug">
                        {project.title}
                      </h3>
                    </div>
                  </div>

                  <div className="p-5 sm:p-6">
                    <p className="text-sm text-slate-600 leading-relaxed line-clamp-2">
                      {project.summary}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Project Dossier Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-[#061226]/80 backdrop-blur-sm p-4"
            onClick={() => setActiveProject(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl overflow-hidden rounded-xl bg-white shadow-2xl border border-slate-200"
            >
              <div className="relative aspect-[16/9] w-full bg-[#0B1D3A]">
                {activeProject.visualType === 'photo' && activeProject.image ? (
                  <ResilientImage
                    src={activeProject.image}
                    alt={activeProject.imageAlt}
                    className="h-full w-full object-cover"
                    fallbackTitle={activeProject.title}
                  />
                ) : (
                  <BlueprintVisualPlate
                    variant={
                      activeProject.visualType === 'cad-blueprint'
                        ? 'cad-blueprint'
                        : 'elevation-wireframe'
                    }
                  />
                )}
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  aria-label="Close project view"
                  className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-md bg-white/95 text-[#0B1D3A] hover:bg-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="p-6 sm:p-8">
                <p className="text-xs font-semibold text-[#0284C7]">
                  <span>{activeProject.typeTag}</span>
                  <span aria-hidden="true"> · </span>
                  <span>{activeProject.scope}</span>
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-1.5 font-display text-2xl font-bold text-[#0B1D3A]"
                >
                  {activeProject.title}
                </h3>
                <p className="mt-3 text-base text-slate-600 leading-relaxed">
                  {activeProject.summary}
                </p>

                <ul className="mt-5 space-y-2 border-t border-slate-100 pt-5">
                  {activeProject.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <Check className="h-4 w-4 shrink-0 text-[#0284C7] mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex flex-wrap items-center justify-end gap-3 border-t border-slate-100 pt-5">
                  <button
                    type="button"
                    onClick={() => setActiveProject(null)}
                    className="rounded-md border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
                  >
                    Close
                  </button>
                  <button
                    type="button"
                    onClick={handleConsultProject}
                    className="inline-flex items-center gap-2 rounded-md bg-[#0B1D3A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#143666] transition-colors"
                  >
                    <span>Discuss a Similar Build</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

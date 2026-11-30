import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { SITE_IMAGES } from '../data/siteData';
import { ResilientImage } from './ResilientImage';

export function AboutSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], [-40, 40]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#061226] py-28 sm:py-36 text-white"
    >
      {/* Parallax Luxury House Backdrop */}
      <motion.div
        style={{ y: bgY }}
        className="absolute -inset-y-16 inset-x-0 pointer-events-none select-none"
      >
        <ResilientImage
          src={SITE_IMAGES.heroLuxuryVilla}
          alt="Luxury modern residence built with A.M. BUILDERS architectural precision"
          className="h-full w-full object-cover object-center opacity-45"
          fallbackTitle="A.M. BUILDERS Architecture"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#061226]/95 via-[#0B1D3A]/85 to-[#061226]/75"
          aria-hidden="true"
        />
      </motion.div>

      {/* Glassmorphic Editorial Frame */}
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl rounded-xl border border-white/15 bg-[#0B1D3A]/75 backdrop-blur-md p-8 sm:p-12 shadow-2xl"
        >
          <p className="text-sm font-semibold tracking-wide text-[#7DD3FC] mb-3">
            About A.M. BUILDERS
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white [text-wrap:balance]">
            Building Trust Through Quality Construction
          </h2>

          <p className="mt-6 text-base sm:text-lg text-slate-200 leading-relaxed">
            A.M. BUILDERS is a home construction company dedicated to delivering quality
            construction, modern architectural designs and reliable building solutions. From
            residential and commercial construction to grey structure, complete finishing,
            renovation and 3D elevation designing, we help turn your dream property into reality.
          </p>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6 border-t border-white/15 pt-7">
            <div>
              <p className="text-xs font-medium text-[#7DD3FC]">Core Commitment</p>
              <p className="mt-1 font-display text-base font-bold text-white">
                Quality You Can Trust
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-[#7DD3FC]">Technical Leadership</p>
              <p className="mt-1 font-display text-base font-bold text-white">
                Trust Our Engineers
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-[#7DD3FC]">Peace of Mind</p>
              <p className="mt-1 font-display text-base font-bold text-white">
                Your Home is Safe with Us
              </p>
            </div>
          </div>

          <div className="mt-8">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-md bg-[#38BDF8] px-5 py-3 text-sm font-semibold text-[#061226] hover:bg-[#7DD3FC] transition-colors whitespace-nowrap"
            >
              <span>Schedule a Consultation</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

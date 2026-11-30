import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import { ShieldCheck } from 'lucide-react';
import {
  WHY_CHOOSE_POINTS,
  VERIFIED_BENCHMARKS,
  SITE_IMAGES,
} from '../data/siteData';
import { ResilientImage } from './ResilientImage';

function AnimatedCounter({ target, suffix }: { target: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!inView) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setDisplayValue(target);
      return;
    }

    const duration = 900;
    const start = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(target * eased));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [inView, target]);

  return (
    <span ref={ref} className="font-mono-tabular">
      {target < 10 && displayValue < 10 ? `0${displayValue}` : displayValue}
      {suffix}
    </span>
  );
}

export function WhyChooseSection() {
  return (
    <section id="why-us" className="bg-white py-24 sm:py-28 border-b border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* 2-Column Balanced Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Left Content (6 cols) */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                <p className="text-sm font-semibold tracking-wide text-[#0284C7] mb-2">
                  Why Choose A.M. BUILDERS
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1D3A] [text-wrap:balance]">
                  Your Home is Safe with Us
                </h2>
                <p className="mt-4 text-base text-slate-600 leading-relaxed max-w-xl">
                  Trust Our Engineers. We build every residence and commercial facility with
                  disciplined engineering oversight, transparent material standards, and dedicated
                  site teams.
                </p>
              </motion.div>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5">
                {WHY_CHOOSE_POINTS.map((point, index) => (
                  <motion.div
                    key={point.title}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.45,
                      delay: index * 0.06,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="rounded-lg border border-slate-200 bg-[#F4F6FA]/70 p-5 transition-colors hover:border-[#0284C7]/40 hover:bg-white"
                  >
                    <div className="flex items-center gap-2.5 mb-2">
                      <ShieldCheck className="h-5 w-5 shrink-0 text-[#0284C7]" />
                      <h3 className="font-display text-base font-bold text-[#0B1D3A]">
                        {point.title}
                      </h3>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">{point.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Engineers Image (6 cols, stretched full height on desktop) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative overflow-hidden rounded-xl border border-slate-200 bg-[#0B1D3A] min-h-[380px] lg:h-full"
          >
            <ResilientImage
              src={SITE_IMAGES.engineersReview}
              alt="Professional civil engineers wearing safety helmets reviewing construction plans at a building site"
              className="h-full w-full object-cover object-center lg:h-full"
              fallbackTitle="A.M. BUILDERS Site Engineering Team"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#061226]/90 via-[#061226]/20 to-transparent"
              aria-hidden="true"
            />
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <p className="text-xs font-medium text-[#7DD3FC]">
                Trust Our Engineers · Quality You Can Trust
              </p>
              <p className="mt-1 font-display text-xl font-bold text-white leading-snug">
                Direct Engineer Supervision on Every Structural Blueprint &amp; Pour
              </p>
            </div>
          </motion.div>
        </div>

        {/* Full-Width Verified Benchmarks Strip */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-6 rounded-xl bg-[#0B1D3A] p-6 sm:p-8 text-white"
        >
          {VERIFIED_BENCHMARKS.map((item) => (
            <div
              key={item.label}
              className="border-white/10 lg:border-r lg:last:border-r-0 lg:pr-6"
            >
              <p className="font-display text-3xl sm:text-4xl font-bold text-[#38BDF8]">
                <AnimatedCounter target={item.value} suffix={item.suffix} />
              </p>
              <p className="mt-1.5 font-display text-sm sm:text-base font-semibold text-white">
                {item.label}
              </p>
              <p className="mt-0.5 text-xs sm:text-sm text-slate-300">{item.detail}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

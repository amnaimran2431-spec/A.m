import { motion } from 'motion/react';
import {
  MessageSquareText,
  MapPinned,
  Box,
  Hammer,
  PaintRoller,
  KeyRound,
} from 'lucide-react';
import { PROCESS_STEPS } from '../data/siteData';

const STEP_ICONS = [
  MessageSquareText,
  MapPinned,
  Box,
  Hammer,
  PaintRoller,
  KeyRound,
];

export function ProcessSection() {
  return (
    <section
      id="process"
      className="architectural-grid-light bg-[#F4F6FA] py-24 sm:py-28 border-b border-slate-200"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14"
        >
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-wide text-[#0284C7] mb-2">
              Construction Process
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1D3A] [text-wrap:balance]">
              Six Disciplined Phases From First Sketch to Handover
            </h2>
          </div>
          <p className="max-w-md text-base text-slate-600 leading-relaxed">
            A structured engineering workflow keeps timelines predictable, budgets clear, and every
            structural milestone verified.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {PROCESS_STEPS.map((step, index) => {
            const Icon = STEP_ICONS[index];
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.07,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group relative flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#0284C7]/40 hover:shadow-[0_16px_36px_rgba(11,29,58,0.07)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#0B1D3A] text-[#38BDF8] transition-transform duration-300 group-hover:scale-105">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono-tabular text-2xl font-bold text-slate-300 group-hover:text-[#0284C7] transition-colors">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-[#0B1D3A] mb-3">
                    {step.number} — {step.title}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>

                <div className="mt-6 h-[2px] w-full overflow-hidden rounded-full bg-slate-100">
                  <div className="h-full w-0 bg-[#0284C7] transition-all duration-500 group-hover:w-full" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

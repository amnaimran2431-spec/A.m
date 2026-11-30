import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { BrandMark } from './BrandMark';

export function Preloader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timer = window.setTimeout(() => {
      setVisible(false);
    }, prefersReducedMotion ? 150 : 950);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#061226] text-white pointer-events-none"
          aria-hidden="true"
        >
          <div className="architectural-grid absolute inset-0 opacity-40" />
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex flex-col items-center gap-4"
          >
            <BrandMark className="w-16 h-16" variant="light" />
            <div className="text-center">
              <p className="font-display text-2xl font-bold tracking-[0.14em] text-white">
                A.M. BUILDERS
              </p>
              <p className="mt-1 text-xs tracking-[0.2em] text-[#BAE6FD]/80">
                Your Home is Safe with Us
              </p>
            </div>
            <div className="mt-2 h-[2px] w-44 overflow-hidden bg-white/15 rounded-full">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="h-full w-full origin-left bg-[#38BDF8]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

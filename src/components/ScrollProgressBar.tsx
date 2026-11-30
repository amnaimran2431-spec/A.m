import { motion, useScroll, useSpring } from 'motion/react';

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-16 left-0 right-0 z-50 h-[2px] origin-left bg-gradient-to-r from-[#38BDF8] via-[#7DD3FC] to-[#0284C7] pointer-events-none"
      aria-hidden="true"
    />
  );
}

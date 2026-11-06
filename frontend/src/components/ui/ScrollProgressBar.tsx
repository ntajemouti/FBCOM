'use client';

import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

export default function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  
  // Smooth spring physics for silky liquid scroll tracking
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 24,
    restDelta: 0.001,
  });

  return (
    <div className="fixed top-0 left-0 right-0 h-[3px] z-[100] pointer-events-none bg-transparent">
      <motion.div
        style={{ scaleX }}
        className="w-full h-full origin-left bg-gradient-to-r from-[#00ACC5] via-[#2563EB] to-[#00D2ED] shadow-[0_0_12px_rgba(0,172,197,0.8)]"
      />
    </div>
  );
}

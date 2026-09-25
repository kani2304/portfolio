import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const triggerPageSweep = () => {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('manga-page-sweep'));
  }
};

export const PageSweepTransition: React.FC = () => {
  const [isSweeping, setIsSweeping] = useState(false);

  useEffect(() => {
    const handleSweep = () => {
      // Respect reduced motion
      if (
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ) {
        return;
      }
      setIsSweeping(true);
      const timer = setTimeout(() => {
        setIsSweeping(false);
      }, 420);
      return () => clearTimeout(timer);
    };

    window.addEventListener('manga-page-sweep', handleSweep);
    return () => window.removeEventListener('manga-page-sweep', handleSweep);
  }, []);

  return (
    <AnimatePresence>
      {isSweeping && (
        <div
          className="fixed inset-0 z-50 pointer-events-none overflow-hidden"
          aria-hidden="true"
        >
          {/* Paper and ink sweep layer */}
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: '100%' }}
            exit={{ x: '100%' }}
            transition={{
              duration: 0.4,
              ease: [0.22, 1, 0.36, 1], // Smooth snappy cubic bezier
            }}
            className="absolute inset-0 bg-paper-card border-r-4 border-ink-900 shadow-2xl flex items-center justify-end"
          >
            {/* Trailing vermilion ink accent stroke */}
            <div className="w-1.5 h-full bg-vermilion" />
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { useSoundEffects } from '../../hooks/useSoundEffects';

export const PageIndicator: React.FC = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const { playClick } = useSoundEffects();

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const winScroll = window.pageYOffset || document.documentElement.scrollTop;
          const height =
            document.documentElement.scrollHeight - document.documentElement.clientHeight;
          const scrolled = height > 0 ? (winScroll / height) * 100 : 0;
          setScrollProgress(Math.min(100, Math.max(0, scrolled)));

          // Smooth chapter estimate (1 to 9)
          const calculatedPage = Math.min(9, Math.max(1, Math.ceil((scrolled / 100) * 9)));
          setCurrentPage(calculatedPage);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    playClick();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <aside
      aria-label="Reading page indicator"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-30 flex items-center gap-2 select-none"
    >
      <div className="bg-paper-card ink-border px-3 py-1.5 shadow-ink-sm flex items-center gap-3">
        {/* Progress Line with moving ink marker */}
        <div className="w-16 sm:w-24 h-1.5 bg-paper-border relative overflow-visible rounded-full">
          <div
            className="h-full bg-ink-900 transition-all duration-300 ease-out rounded-full"
            style={{ width: `${scrollProgress}%` }}
          />
          {/* Moving vermilion ink marker */}
          <div
            className="absolute top-1/2 -translate-y-1/2 w-2.5 h-2.5 bg-vermilion rounded-full shadow-ink-sm border border-paper pointer-events-none transition-all duration-300 ease-out"
            style={{ left: `calc(${scrollProgress}% - 5px)` }}
          />
        </div>

        <div className="font-mono text-[10px] sm:text-xs font-bold text-ink-900 tracking-wider">
          <span className="text-vermilion">P.0{currentPage}</span>
          <span className="text-muted"> / 09</span>
        </div>
      </div>

      {scrollProgress > 12 && (
        <button
          onClick={scrollToTop}
          data-cursor="cta"
          className="p-2 bg-ink-900 text-paper border-2 border-ink-900 shadow-ink-sm hover:bg-vermilion transition-colors cursor-pointer"
          title="Scroll back to Cover"
          aria-label="Scroll back to cover"
        >
          <ArrowUp className="w-3.5 h-3.5" />
        </button>
      )}
    </aside>
  );
};

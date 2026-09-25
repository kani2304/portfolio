import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Sparkles, BookOpen, Layers, FileText } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';
import { useSoundEffects } from '../../hooks/useSoundEffects';
import { PhysicalMangaVolume } from '../manga/PhysicalMangaVolume';
import { useMouseParallax } from '../../hooks/useMouseParallax';

export const HeroCover: React.FC = () => {
  const { personal, socials } = portfolioData;
  const { playPageTurn, playClick } = useSoundEffects();
  const { ref: parallaxRef } = useMouseParallax(2.5, 4, 12);

  const scrollToSection = (id: string, playSound?: () => void) => {
    if (playSound) playSound();
    const el = document.getElementById(id);
    if (el) {
      const navOffset = 70;
      const elementPosition = el.getBoundingClientRect().top + window.pageYOffset;
      const offsetPosition = elementPosition - navOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  const handleEnterStory = (e: React.MouseEvent) => {
    e.preventDefault();
    scrollToSection('origin', playPageTurn);
  };

  const handleViewProjects = (e: React.MouseEvent) => {
    e.preventDefault();
    scrollToSection('quests', playClick);
  };

  return (
    <section
      id="cover"
      ref={parallaxRef}
      className="relative min-h-screen pt-24 pb-16 px-4 sm:px-6 lg:px-8 flex flex-col justify-between overflow-hidden"
    >
      {/* Background Screentone Textures (Layer 0) */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="absolute inset-0 manga-paper-texture pointer-events-none -z-10"
      />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.35 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="absolute inset-0 manga-speedlines-diagonal pointer-events-none -z-10 will-change-transform"
        style={{
          transform: 'translate3d(calc(var(--parallax-tx, 0px) * 0.25), calc(var(--parallax-ty, 0px) * 0.25), 0)',
        }}
      />

      {/* Decorative Volume Proof Card */}
      <div className="max-w-6xl mx-auto w-full my-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.985 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative bg-paper-card ink-border-thick shadow-ink-xl p-6 sm:p-10 md:p-12 overflow-hidden"
        >
          {/* Top Manga Header Band */}
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.15 }}
            className="flex flex-wrap items-center justify-between border-b-2 border-ink-900 pb-4 mb-8 gap-4"
          >
            <div className="flex items-center gap-3">
              <span className="bg-ink-900 text-paper font-mono text-xs font-black px-2.5 py-1 tracking-widest uppercase shadow-ink-sm">
                {personal.volumeNumber}
              </span>
              <span className="font-jp text-xs font-bold text-ink-700">
                巻之一 // 少年工学
              </span>
              <span className="font-mono text-xs text-muted hidden sm:inline">
                ISSUE #{personal.year}
              </span>
            </div>

            <div className="flex items-center gap-3 font-mono text-xs text-muted">
              <span className="text-vermilion font-bold tracking-widest">SERIALIZED PORTFOLIO</span>
              <span>//</span>
              <span>INDIA</span>
            </div>
          </motion.div>

          {/* Main Cover Typography & Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Column: Title & Headline (7 cols) */}
            <div className="lg:col-span-7 space-y-6 relative z-10">
              {/* Tagline Badge */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.25 }}
                className="inline-flex items-center gap-2 px-3 py-1 bg-paper border border-ink-900 font-mono text-xs uppercase tracking-widest text-ink-800"
              >
                <Sparkles className="w-3.5 h-3.5 text-vermilion" />
                <span>{personal.tagline}</span>
              </motion.div>

              {/* Main Character Name Reveal */}
              <div>
                <motion.span
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.32 }}
                  className="block font-jp text-lg sm:text-2xl font-black text-ink-500 tracking-wider mb-1"
                >
                  {personal.nameJapanese}
                </motion.span>
                
                <motion.h1
                  initial={{ clipPath: 'polygon(0 0, 0 0, 0 100%, 0% 100%)', opacity: 0.8 }}
                  animate={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0% 100%)', opacity: 1 }}
                  transition={{ duration: 0.75, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
                  className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-tight text-ink-900 uppercase leading-[0.88] will-change-[clip-path]"
                >
                  KANISHK
                  <br />
                  <span className="relative inline-block text-ink-900">
                    GIRI
                    {/* Animated hand-drawn style vermilion ink stroke underneath */}
                    <motion.span
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 0.65, delay: 0.75, ease: [0.16, 1, 0.3, 1] }}
                      style={{ originX: 0 }}
                      className="absolute -bottom-2 left-0 right-0 h-2 bg-vermilion/85 transform -rotate-1 pointer-events-none rounded-[1px]"
                    />
                  </span>
                </motion.h1>
              </div>

              {/* Primary Quote / Editorial Statement */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.62 }}
                className="border-l-4 border-ink-900 pl-4 py-1"
              >
                <p className="font-editorial text-2xl sm:text-3xl md:text-4xl italic text-ink-900 font-bold leading-tight">
                  "{personal.heroStatement}"
                </p>
                <p className="font-sans text-sm sm:text-base text-ink-700 mt-2 max-w-xl leading-relaxed">
                  {personal.heroSecondary}
                </p>
              </motion.div>

              {/* Verified Role Pills */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.82 }}
                className="flex flex-wrap gap-2 pt-2"
              >
                {personal.roles.map((role, rIdx) => (
                  <motion.span
                    key={role}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.85 + rIdx * 0.05 }}
                    className="font-mono text-xs uppercase px-3 py-1 bg-paper text-ink-900 border-2 border-ink-900 font-bold tracking-wider shadow-ink-sm"
                  >
                    {role}
                  </motion.span>
                ))}
              </motion.div>

              {/* Tactile CTAs: Rock-solid, fully clickable & responsive */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 1.05 }}
                className="flex flex-wrap items-center gap-3 pt-4 relative z-20 pointer-events-auto"
              >
                <a
                  href="#origin"
                  data-cursor="cta"
                  onClick={handleEnterStory}
                  className="group px-4 sm:px-5 py-3 bg-ink-900 text-paper border-2 border-ink-900 font-mono text-xs sm:text-sm uppercase font-black tracking-widest flex items-center gap-2 hover:bg-vermilion transition-all duration-200 shadow-ink hover:shadow-ink-lg hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] active:shadow-ink-sm cursor-pointer select-none"
                  aria-label="Enter the story (Scrolls to Chapter 01)"
                >
                  <BookOpen className="w-4 h-4 flex-shrink-0" />
                  <span>ENTER THE STORY</span>
                  <span className="transform group-hover:translate-x-1 transition-transform duration-200">
                    →
                  </span>
                </a>

                <a
                  href="#quests"
                  data-cursor="cta"
                  onClick={handleViewProjects}
                  className="group px-4 sm:px-5 py-3 bg-paper text-ink-900 border-2 border-ink-900 font-mono text-xs sm:text-sm uppercase font-black tracking-widest flex items-center gap-2 hover:bg-paper-dark transition-all duration-200 shadow-ink hover:shadow-ink-lg hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] active:shadow-ink-sm cursor-pointer select-none"
                  aria-label="View quests (Scrolls to Chapter 02 Featured Projects)"
                >
                  <Layers className="w-4 h-4 flex-shrink-0" />
                  <span>VIEW QUESTS</span>
                  <span className="transform group-hover:translate-x-1 transition-transform duration-200">
                    →
                  </span>
                </a>

                <a
                  href="/assets/kanishk-resume.pdf"
                  data-cursor="cta"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group px-4 sm:px-5 py-3 bg-paper-panel text-vermilion border-2 border-vermilion font-mono text-xs sm:text-sm uppercase font-black tracking-widest flex items-center gap-2 hover:bg-vermilion hover:text-paper transition-all duration-200 shadow-ink hover:shadow-ink-lg hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] active:shadow-ink-sm cursor-pointer select-none"
                  title="View / Download Kanishk Giri Resume (PDF)"
                  aria-label="View Kanishk Giri Resume in PDF"
                >
                  <FileText className="w-4 h-4 text-vermilion group-hover:text-paper transition-colors flex-shrink-0" />
                  <span>RESUME (PDF)</span>
                  <span className="transform group-hover:translate-x-0.5 -translate-y-0.5 transition-transform text-xs">
                    ↗
                  </span>
                </a>
              </motion.div>
            </div>

            {/* Right Column: Signature 3D Manga Volume Object (5 cols) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.6 }}
              className="lg:col-span-5 flex flex-col items-center justify-center relative py-4 will-change-transform"
              style={{
                transform:
                  'translate3d(calc(var(--parallax-tx, 0px) * 0.45), calc(var(--parallax-ty, 0px) * 0.45), 0)',
              }}
            >
              {/* Corner Registration Crosshairs with tiered depth */}
              <span
                className="absolute top-0 left-2 font-mono text-[9px] text-muted/30 select-none will-change-transform"
                style={{
                  transform:
                    'translate3d(calc(var(--parallax-tx, 0px) * 0.9), calc(var(--parallax-ty, 0px) * 0.9), 0)',
                }}
              >
                +
              </span>
              <span
                className="absolute top-0 right-2 font-mono text-[9px] text-muted/30 select-none will-change-transform"
                style={{
                  transform:
                    'translate3d(calc(var(--parallax-tx, 0px) * 0.9), calc(var(--parallax-ty, 0px) * 0.9), 0)',
                }}
              >
                +
              </span>
              <span
                className="absolute bottom-0 left-2 font-mono text-[9px] text-muted/30 select-none will-change-transform"
                style={{
                  transform:
                    'translate3d(calc(var(--parallax-tx, 0px) * 0.9), calc(var(--parallax-ty, 0px) * 0.9), 0)',
                }}
              >
                +
              </span>
              <span
                className="absolute bottom-0 right-2 font-mono text-[9px] text-muted/30 select-none will-change-transform"
                style={{
                  transform:
                    'translate3d(calc(var(--parallax-tx, 0px) * 0.9), calc(var(--parallax-ty, 0px) * 0.9), 0)',
                }}
              >
                +
              </span>

              {/* Signature 3D Floating Book */}
              <PhysicalMangaVolume className="w-full flex justify-center" />

              {/* Spec & Classification Under-strip */}
              <div className="w-full max-w-xs mt-3 pt-3 border-t border-ink-900/30 flex items-center justify-between text-center font-mono text-[10px] text-muted">
                <span className="text-vermilion font-bold">{personal.statusBadge}</span>
                <span>ISBN-978-KG-DEV</span>
              </div>
            </motion.div>
          </div>

          {/* Bottom Cover Strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 1.15 }}
            className="mt-8 pt-4 border-t-2 border-ink-900 flex flex-wrap items-center justify-between gap-4 font-mono text-xs text-ink-700"
          >
            <div className="flex items-center gap-4">
              <span>LOCATION: BHOPAL / VARANASI, INDIA</span>
              <span className="hidden sm:inline">|</span>
              <span className="hidden sm:inline">STACK: NEXT.JS · FLUTTER · ML</span>
            </div>

            <div className="flex items-center gap-3">
              {socials.slice(0, 3).map((soc) => (
                <a
                  key={soc.label}
                  href={soc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-vermilion transition-colors font-bold uppercase text-[11px]"
                >
                  {soc.label} ↗
                </a>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Scroll invitation */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 1.35 }}
          className="flex items-center justify-center mt-6"
        >
          <a
            href="#origin"
            onClick={handleEnterStory}
            className="flex items-center gap-2 font-mono text-xs text-muted hover:text-ink-900 transition-colors uppercase tracking-widest cursor-pointer select-none"
          >
            <span>TURN TO CHAPTER 01</span>
            <ArrowDown className="w-3.5 h-3.5 animate-bounce text-vermilion" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

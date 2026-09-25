import React from 'react';
import { motion } from 'framer-motion';
import { JapaneseStamp } from './JapaneseStamp';

interface ChapterHeaderProps {
  chapterNumber: string;
  kanjiTitle: string;
  englishTitle: string;
  subtitle?: string;
  stampText?: string;
  stampSubtext?: string;
  className?: string;
  align?: 'left' | 'center';
}

export const ChapterHeader: React.FC<ChapterHeaderProps> = ({
  chapterNumber,
  kanjiTitle,
  englishTitle,
  subtitle,
  stampText,
  stampSubtext,
  className = '',
  align = 'left',
}) => {
  const isCentered = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.4 }}
      className={`relative mb-10 md:mb-14 ${isCentered ? 'text-center' : 'text-left'} ${className}`}
    >
      {/* 1. Top Chapter Marker & Drawing Line (Staggered 100ms) */}
      <div
        className={`flex items-center gap-3 mb-2 font-mono text-[11px] text-muted tracking-widest uppercase ${
          isCentered ? 'justify-center' : 'justify-start'
        }`}
      >
        <motion.span
          initial={{ opacity: 0, x: -8 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.3, delay: 0.05 }}
          className="text-vermilion font-bold font-mono"
        >
          [{chapterNumber}]
        </motion.span>

        {/* 2. Horizontal Inking Line that draws across */}
        <motion.span
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          style={{ originX: isCentered ? 0.5 : 0 }}
          className="w-12 h-[2px] bg-ink-900"
        />

        {/* 4. Small Japanese Annotation */}
        <motion.span
          initial={{ opacity: 0, y: 4 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.35, delay: 0.35 }}
          className="font-jp text-[12px] text-ink-700 tracking-normal font-semibold"
        >
          {kanjiTitle}
        </motion.span>
        <span className="text-muted/40 font-mono hidden sm:inline">// VOLUME 01</span>
      </div>

      {/* 3. Main Title Row with Masked Print Reveal */}
      <div
        className={`flex flex-wrap items-center gap-4 ${
          isCentered ? 'justify-center' : 'justify-between'
        }`}
      >
        <motion.h2
          initial={{ clipPath: 'polygon(0 0, 0 0, 0 100%, 0% 100%)', opacity: 0.8 }}
          whileInView={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0% 100%)', opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tight text-ink-900 uppercase font-black leading-none will-change-[clip-path]"
        >
          {englishTitle}
        </motion.h2>

        {stampText && (
          <motion.div
            initial={{ opacity: 0, scale: 1.25, rotate: -12 }}
            whileInView={{ opacity: 1, scale: 1, rotate: -3 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: 0.45, ease: 'easeOut' }}
            className="hidden sm:block"
          >
            <JapaneseStamp
              kanji={stampText}
              subtext={stampSubtext || 'VERIFIED'}
              size="md"
            />
          </motion.div>
        )}
      </div>

      {/* Editorial Subtitle / Narrative statement */}
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.5 }}
          className="mt-3 font-editorial italic text-base sm:text-lg md:text-xl text-ink-700 max-w-2xl leading-relaxed"
        >
          "{subtitle}"
        </motion.p>
      )}

      {/* Micro-alignment crosshair for print registration */}
      <span
        className={`absolute -bottom-3 ${
          isCentered ? 'left-1/2 -translate-x-1/2' : 'left-0'
        } font-mono text-[9px] text-muted/30 select-none`}
        aria-hidden="true"
      >
        +
      </span>
    </motion.div>
  );
};

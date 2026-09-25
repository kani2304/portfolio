import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../../data/portfolio';
import { ChapterHeader } from '../manga/ChapterHeader';
import { MangaPanel } from '../manga/MangaPanel';
import { JapaneseStamp } from '../manga/JapaneseStamp';
import { MangaSpreadFolio } from '../manga/MangaSpreadFolio';
import { Mail, Phone, Copy, Check, Send, ArrowUpRight } from 'lucide-react';
import { GithubIcon, LinkedinIcon, LeetCodeIcon } from '../ui/Icons';
import { useSoundEffects } from '../../hooks/useSoundEffects';

export const FinalPanel: React.FC = () => {
  const { finalPanel, socials } = portfolioData;
  const [copied, setCopied] = useState(false);
  const { playClick, playStamp } = useSoundEffects();

  const handleCopyEmail = () => {
    playStamp();
    navigator.clipboard.writeText(finalPanel.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="final-panel" className="py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      <MangaSpreadFolio
        chapterNumber="CHAPTER 09"
        title="FINALE & TRANSMISSION // 終章・通信録"
        pageNumber="P.16-17"
      />

      <ChapterHeader
        chapterNumber="CHAPTER 09"
        kanjiTitle="終章 // 最終話"
        englishTitle="FINAL PANEL"
        subtitle="Every volume concludes to begin the next arc. The signal is open."
        stampText="終幕"
        stampSubtext="FINALE"
        align="center"
      />

      <div className="max-w-4xl mx-auto">
        <MangaPanel
          className="p-8 sm:p-12 md:p-16 text-center"
          variant="card"
          borderWidth="heavy"
          shadow="vermilion"
          registrationMarks
        >
          {/* Top Manga Banner */}
          <div className="inline-block p-1.5 bg-paper border border-ink-900 font-mono text-xs uppercase tracking-widest text-vermilion font-bold mb-6">
            // {finalPanel.chapterTag} · {finalPanel.subheading}
          </div>

          {/* Sequential 3-Line Title Reveal */}
          <div className="font-editorial text-3xl sm:text-5xl md:text-6xl italic text-ink-900 font-bold mb-4 leading-tight space-y-1">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: 0.1 }}
            >
              EVERY STORY
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: 0.25 }}
            >
              NEEDS A NEXT
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: 0.4 }}
              className="text-vermilion"
            >
              CHAPTER.
            </motion.div>
          </div>

          {/* Subheading prompt */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.55 }}
            className="font-display text-2xl sm:text-3xl text-muted uppercase tracking-wider mb-6"
          >
            WHAT'S YOURS?
          </motion.p>

          {/* Subtle final ink line */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="w-24 h-[2px] bg-ink-900 mx-auto mb-8"
          />

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.7 }}
            className="font-sans text-sm sm:text-base text-ink-700 max-w-xl mx-auto mb-10 leading-relaxed"
          >
            Whether you have a software engineering opportunity, a high-concurrency platform challenge, or an ambitious digital product to build — let's begin the next chapter.
          </motion.p>

          {/* Primary Action Button: Start a Project */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.8 }}
            className="flex flex-wrap items-center justify-center gap-4 mb-10"
          >
            <a
              href={`mailto:${finalPanel.email}?subject=Project%20Inquiry%20//%20Next%20Chapter`}
              onClick={playClick}
              className="group px-8 py-4 bg-ink-900 text-paper font-mono text-xs sm:text-sm uppercase font-black tracking-widest flex items-center gap-2 hover:bg-vermilion transition-all duration-200 shadow-ink hover:shadow-ink-lg hover:-translate-y-0.5 cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>{finalPanel.ctaLabel}</span>
              <span className="transform group-hover:translate-x-1 transition-transform duration-200">
                →
              </span>
            </a>

            <button
              onClick={handleCopyEmail}
              className="px-6 py-4 bg-paper text-ink-900 border-2 border-ink-900 font-mono text-xs sm:text-sm uppercase font-bold tracking-wider flex items-center gap-2 hover:bg-paper-dark transition-all shadow-ink cursor-pointer"
              title="Copy Email Address"
            >
              {copied ? <Check className="w-4 h-4 text-vermilion" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'COPIED TO CLIPBOARD!' : 'COPY EMAIL'}</span>
            </button>
          </motion.div>

          {/* Verified Social Channels */}
          <div className="pt-8 border-t-2 border-ink-900">
            <span className="font-mono text-xs text-muted uppercase tracking-widest block mb-4 font-bold">
              VERIFIED COMMUNICATION CHANNELS:
            </span>

            <div className="flex flex-wrap items-center justify-center gap-3">
              {socials.map((soc) => {
                const getIcon = () => {
                  switch (soc.iconName) {
                    case 'mail':
                      return <Mail className="w-3.5 h-3.5" />;
                    case 'github':
                      return <GithubIcon className="w-3.5 h-3.5" />;
                    case 'linkedin':
                      return <LinkedinIcon className="w-3.5 h-3.5" />;
                    case 'code':
                      return <LeetCodeIcon className="w-3.5 h-3.5" />;
                    case 'phone':
                      return <Phone className="w-3.5 h-3.5" />;
                    default:
                      return <ArrowUpRight className="w-3.5 h-3.5" />;
                  }
                };

                return (
                  <a
                    key={soc.label}
                    href={soc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={playClick}
                    className="flex items-center gap-2 px-3 py-2 bg-paper border border-ink-900 text-ink-900 hover:bg-ink-900 hover:text-paper font-mono text-xs uppercase tracking-wider transition-colors shadow-ink-sm"
                  >
                    {getIcon()}
                    <span className="font-bold">{soc.label}</span>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Final Manga Stamp */}
          <div className="mt-10 flex items-center justify-center gap-4">
            <JapaneseStamp kanji="完" subtext="TO BE CONTINUED" size="lg" />
          </div>
        </MangaPanel>
      </div>
    </section>
  );
};

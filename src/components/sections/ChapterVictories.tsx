import React from 'react';
import { motion } from 'framer-motion';
import type { VictoryAchievement } from '../../types/portfolio';
import { ChapterHeader } from '../manga/ChapterHeader';
import { MangaPanel } from '../manga/MangaPanel';
import { JapaneseStamp } from '../manga/JapaneseStamp';
import { MangaSpreadFolio } from '../manga/MangaSpreadFolio';
import { CheckCircle2, ShieldCheck, Award, ExternalLink } from 'lucide-react';
import { useSoundEffects } from '../../hooks/useSoundEffects';

interface ChapterVictoriesProps {
  victories: VictoryAchievement[];
  onViewCertificate: (victory: VictoryAchievement) => void;
}

export const ChapterVictories: React.FC<ChapterVictoriesProps> = ({
  victories,
  onViewCertificate,
}) => {
  const { playStamp } = useSoundEffects();
  const featuredVictory = victories[0]; // The Exhibits' UTTHAN IIT BHU 1st place
  const otherVictories = victories.slice(1);

  return (
    <section id="victories" className="py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      <MangaSpreadFolio
        chapterNumber="CHAPTER 06"
        title="VICTORIES & TRIUMPHS // 勝利・戦果録"
        pageNumber="P.10-11"
      />

      <ChapterHeader
        chapterNumber="CHAPTER 06"
        kanjiTitle="第04章 // 勝利"
        englishTitle="VICTORIES & TRIUMPHS"
        subtitle="Competitive milestones, hackathon podium finishes, and accredited institutional recognition."
        stampText="勝利"
        stampSubtext="VICTORIES"
      />

      {/* Featured Primary Victory: The Exhibits' UTTHAN — Exact Layout from Reference */}
      {featuredVictory && (
        <MangaPanel
          className="p-6 sm:p-10 mb-10 bg-paper-card border-vermilion"
          variant="card"
          borderWidth="heavy"
          shadow="vermilion"
          registrationMarks
        >
          {/* Header Row: Title & Subtitle on Left, Gold 1st Place Hanko Stamp on Right */}
          <div className="flex flex-wrap items-start justify-between gap-4 mb-6 border-b-2 border-ink-900 pb-5">
            <div>
              <h3 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black uppercase text-ink-900 leading-tight">
                {featuredVictory.event}
              </h3>
              <p className="font-mono text-xs sm:text-sm font-bold text-ink-700 uppercase tracking-wider mt-1.5">
                {featuredVictory.organization} {featuredVictory.projectTeam ? `// ${featuredVictory.projectTeam}` : ''}
              </p>
            </div>

            <div className="flex-shrink-0">
              <JapaneseStamp kanji="金賞" subtext="1ST PLACE" size="md" />
            </div>
          </div>

          {/* Two-Column Spread: 4 Verified Achievement Bullets on Left, Certificate Photo on Right */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Bullet Details */}
            <div className="lg:col-span-7">
              <ul className="space-y-4">
                {featuredVictory.details.map((detail, dIdx) => (
                  <motion.li
                    key={dIdx}
                    initial={{ opacity: 0, x: -8 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.35, delay: dIdx * 0.08 }}
                    className="flex items-start gap-3 text-xs sm:text-sm text-ink-800 font-sans"
                  >
                    <CheckCircle2 className="w-4 h-4 text-vermilion flex-shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{detail}</span>
                  </motion.li>
                ))}
              </ul>

              {/* Action Button & Verified Metadata Tag */}
              <div className="mt-6 pt-4 border-t border-ink-900/15 flex flex-wrap items-center justify-between gap-4">
                <button
                  onClick={() => {
                    playStamp();
                    onViewCertificate(featuredVictory);
                  }}
                  className="group px-4 py-2 bg-ink-900 text-paper font-mono text-xs uppercase font-bold tracking-wider hover:bg-vermilion hover:-translate-y-0.5 active:translate-y-0 active:scale-95 transition-all shadow-ink-sm flex items-center gap-2 cursor-pointer"
                >
                  <Award className="w-3.5 h-3.5 text-vermilion group-hover:text-paper transition-colors" />
                  <span>VIEW CERTIFICATE</span>
                  <span className="transform group-hover:translate-x-1 transition-transform">→</span>
                </button>

                <div className="flex items-center gap-2 font-mono text-[11px] text-muted uppercase">
                  <ShieldCheck className="w-4 h-4 text-vermilion" />
                  <span>OFFICIALLY VERIFIED · IIT (BHU)</span>
                </div>
              </div>
            </div>

            {/* Right Column: Physical Certificate Photo Display */}
            {featuredVictory.certificateImage && (
              <div className="lg:col-span-5">
                <motion.div
                  initial={{ opacity: 0, scale: 0.97 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: 0.15 }}
                  data-cursor="certificate"
                  onClick={() => {
                    playStamp();
                    onViewCertificate(featuredVictory);
                  }}
                  className="group relative cursor-pointer border-4 border-ink-900 bg-paper p-1.5 shadow-ink hover:shadow-ink-lg hover:border-vermilion transition-all duration-200"
                  title="Click to inspect full resolution certificate"
                >
                  <img
                    src={featuredVictory.certificateImage}
                    alt="IIT BHU Certificate of Excellence"
                    className="w-full h-auto object-cover border border-ink-900/20"
                  />
                  <div className="absolute inset-0 bg-ink-950/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 text-paper font-mono text-xs font-bold uppercase tracking-wider">
                    <Award className="w-4 h-4 text-vermilion" />
                    <span>CLICK TO ENLARGE</span>
                  </div>
                </motion.div>
              </div>
            )}
          </div>
        </MangaPanel>
      )}

      {/* Secondary Victories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {otherVictories.map((victory) => {
          const hasCertificate = Boolean(victory.certificateImage);

          return (
            <MangaPanel
              key={victory.id}
              className="p-6 flex flex-col justify-between"
              variant="card"
              borderWidth="normal"
              shadow="normal"
              registrationMarks
            >
              <div>
                {/* Header */}
                <div className="flex items-center justify-between border-b border-ink-900/20 pb-2.5 mb-3">
                  <span className="font-mono text-[11px] font-bold text-vermilion uppercase tracking-wider">
                    // {victory.rankBadge}
                  </span>
                  <span className="font-mono text-[11px] text-muted uppercase">
                    {victory.date}
                  </span>
                </div>

                <h4 className="font-display text-xl sm:text-2xl uppercase font-bold text-ink-900 leading-tight mb-1">
                  {victory.event}
                </h4>
                <p className="font-mono text-xs text-muted uppercase mb-3">
                  {victory.organization}
                </p>

                <ul className="space-y-2 mb-4">
                  {victory.details.map((detail, dIdx) => (
                    <li key={dIdx} className="flex items-start gap-2 text-xs text-ink-700 font-sans">
                      <span className="text-vermilion font-bold mt-0.5">▸</span>
                      <span className="leading-relaxed">{detail}</span>
                    </li>
                  ))}
                </ul>

                {/* If certificate image is available, render interactive thumbnail preview */}
                {hasCertificate && victory.certificateImage && (
                  <div
                    data-certificate="true"
                    data-cursor="certificate"
                    onClick={() => {
                      playStamp();
                      onViewCertificate(victory);
                    }}
                    className="group relative mb-3 border-2 border-ink-900 bg-paper overflow-hidden cursor-pointer shadow-ink-sm hover:border-vermilion transition-all duration-200"
                    title="Click to inspect official certificate document"
                  >
                    <div className="h-28 sm:h-32 w-full overflow-hidden bg-paper-dark/30 flex items-center justify-center">
                      <img
                        src={victory.certificateImage}
                        alt={`${victory.event} preview`}
                        className="w-full h-full object-cover object-top filter grayscale contrast-125 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-300"
                        loading="lazy"
                      />
                    </div>
                    <div className="absolute inset-0 bg-ink-950/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-1.5 text-paper font-mono text-[11px] font-bold uppercase tracking-wider">
                      <Award className="w-3.5 h-3.5 text-vermilion" />
                      <span>INSPECT DOCUMENT</span>
                    </div>
                  </div>
                )}
              </div>

              {hasCertificate && (
                <div className="pt-3 border-t border-ink-900/10 flex flex-wrap items-center justify-between gap-2">
                  {victory.verificationUrl ? (
                    <a
                      href={victory.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      data-cursor="cta"
                      className="inline-flex items-center gap-1 font-mono text-[11px] font-bold text-vermilion hover:underline uppercase"
                      title="Verify on external registry"
                    >
                      <span>VERIFY ONLINE</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  ) : victory.verificationCode ? (
                    <span className="font-mono text-[10px] text-muted uppercase">
                      ID: {victory.verificationCode.slice(0, 10)}...
                    </span>
                  ) : (
                    <span className="font-mono text-[10px] text-muted uppercase">
                      AUTHENTICATED
                    </span>
                  )}

                  <button
                    onClick={() => {
                      playStamp();
                      onViewCertificate(victory);
                    }}
                    data-cursor="cta"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-paper text-ink-900 border border-ink-900 font-mono text-[11px] uppercase font-bold hover:bg-ink-900 hover:text-paper hover:-translate-y-0.5 active:translate-y-0 active:scale-95 transition-all shadow-ink-sm cursor-pointer ml-auto"
                  >
                    <span>VIEW DOCUMENT →</span>
                  </button>
                </div>
              )}
            </MangaPanel>
          );
        })}
      </div>
    </section>
  );
};

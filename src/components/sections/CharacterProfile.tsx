import React from 'react';
import { portfolioData } from '../../data/portfolio';
import { ChapterHeader } from '../manga/ChapterHeader';
import { MangaPanel } from '../manga/MangaPanel';
import { JapaneseStamp } from '../manga/JapaneseStamp';
import { MangaSpreadFolio } from '../manga/MangaSpreadFolio';
import { GraduationCap, Compass } from 'lucide-react';

export const CharacterProfile: React.FC = () => {
  const { character } = portfolioData;

  return (
    <section id="profile" className="py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      <MangaSpreadFolio
        chapterNumber="CHAPTER 08"
        title="CHARACTER PROFILE // 人物・経歴録"
        pageNumber="P.14-15"
      />

      <ChapterHeader
        chapterNumber="CHAPTER 08"
        kanjiTitle="人物 // 経歴録"
        englishTitle="CHARACTER PROFILE"
        subtitle="Specification parameters, character class stats, academic milestones, and core operational ethos."
        stampText="人物"
        stampSubtext="PROFILE"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Manga Character Portrait Card (5 cols) */}
        <MangaPanel
          className="lg:col-span-5 p-6 sm:p-8 flex flex-col items-center"
          variant="card"
          borderWidth="heavy"
          shadow="normal"
          registrationMarks
        >
          {/* Portrait Photo Frame with Corner Brackets */}
          <div className="relative w-full max-w-[280px] aspect-[4/5] bg-ink-900 border-4 border-ink-900 overflow-hidden mb-6 shadow-ink">
            <img
              src={character.portraitUrl}
              alt={character.name}
              className="w-full h-full object-cover grayscale contrast-125 hover:grayscale-0 transition-all duration-300"
              onError={(e) => {
                // Fallback styling if image fails
                (e.target as HTMLElement).style.display = 'none';
              }}
            />
            {/* Corner ink marks on photo */}
            <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-vermilion" />
            <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-vermilion" />
            <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-vermilion" />
            <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-vermilion" />
          </div>

          {/* Character Card Details */}
          <div className="w-full text-center border-b-2 border-ink-900 pb-4 mb-4">
            <span className="font-jp text-xs font-bold text-vermilion block mb-0.5">
              {character.alias}
            </span>
            <h3 className="font-display text-3xl sm:text-4xl font-black uppercase text-ink-900 tracking-tight leading-none mb-1">
              {character.name}
            </h3>
            <span className="font-mono text-xs font-bold text-muted uppercase tracking-wider block">
              CLASS: {character.characterClass}
            </span>
          </div>

          {/* Quick Stats Grid */}
          <div className="w-full grid grid-cols-2 gap-2 mb-4">
            {character.stats.map((stat) => (
              <div key={stat.label} className="p-2.5 bg-paper border border-ink-900/30 text-center">
                <span className="font-display text-2xl font-black text-vermilion block leading-none">
                  {stat.value}
                </span>
                <span className="font-mono text-[9px] uppercase tracking-wider text-ink-900 block font-bold mt-1">
                  {stat.label}
                </span>
                <span className="font-sans text-[10px] text-muted block leading-tight mt-0.5">
                  {stat.description}
                </span>
              </div>
            ))}
          </div>

          <div className="w-full pt-2">
            <JapaneseStamp kanji="合格" subtext="AUTHENTIC" size="md" className="mx-auto" />
          </div>
        </MangaPanel>

        {/* Right Column: Narrative, Education Arcs & Attributes (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Current Quest Callout */}
          <MangaPanel className="p-6" variant="paper" borderWidth="thick" shadow="normal">
            <div className="flex items-center gap-2 mb-2 font-mono text-xs text-vermilion font-bold tracking-widest uppercase">
              <Compass className="w-4 h-4" />
              <span>CURRENT QUEST OBJECTIVE</span>
            </div>
            <p className="font-editorial italic text-lg sm:text-xl text-ink-900 font-semibold leading-relaxed">
              "{character.currentQuest}"
            </p>
          </MangaPanel>

          {/* Education Arcs */}
          <MangaPanel className="p-6 sm:p-7" variant="card" borderWidth="thick" shadow="normal">
            <div className="flex items-center gap-2 mb-4 border-b-2 border-ink-900 pb-2">
              <GraduationCap className="w-5 h-5 text-vermilion" />
              <h4 className="font-display text-2xl uppercase font-bold text-ink-900">
                EDUCATION ARCS
              </h4>
            </div>

            <div className="space-y-6">
              {/* Higher Education */}
              <div className="border-l-4 border-ink-900 pl-4 py-1">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                  <span className="font-mono text-xs text-vermilion font-bold uppercase">
                    {character.education.period} // {character.education.location}
                  </span>
                  <span className="font-mono text-[10px] bg-ink-900 text-paper px-2 py-0.5 uppercase">
                    UNDERGRADUATE
                  </span>
                </div>
                <h5 className="font-display text-xl uppercase font-bold text-ink-900">
                  {character.education.institution}
                </h5>
                <p className="font-mono text-xs text-muted mb-2 font-semibold">
                  {character.education.degree}
                </p>
                <ul className="space-y-1 text-xs text-ink-700">
                  {character.education.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <span className="text-vermilion font-bold">▸</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Senior Secondary */}
              <div className="border-l-4 border-paper-border pl-4 py-1">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                  <span className="font-mono text-xs text-muted font-bold uppercase">
                    {character.previousEducation.period} // {character.previousEducation.location}
                  </span>
                  <span className="font-mono text-[10px] bg-paper-panel text-ink-800 border border-ink-900/30 px-2 py-0.5 uppercase">
                    FOUNDATION
                  </span>
                </div>
                <h5 className="font-display text-xl uppercase font-bold text-ink-900">
                  {character.previousEducation.institution}
                </h5>
                <p className="font-mono text-xs text-muted">
                  {character.previousEducation.degree}
                </p>
              </div>
            </div>
          </MangaPanel>

          {/* Operational Attributes Spec List */}
          <MangaPanel className="p-6" variant="halftone" borderWidth="normal" shadow="sm">
            <span className="font-mono text-[10px] uppercase font-bold text-vermilion tracking-widest block mb-3">
              // CORE OPERATIONAL ATTRIBUTES
            </span>
            <div className="space-y-2">
              {character.attributes.map((attr) => (
                <div
                  key={attr.trait}
                  className="flex items-center justify-between p-2 bg-paper border border-ink-900/20 text-xs font-mono"
                >
                  <span className="text-muted uppercase font-bold">{attr.trait}:</span>
                  <span className="text-ink-900 font-bold">{attr.value}</span>
                </div>
              ))}
            </div>
          </MangaPanel>
        </div>
      </div>
    </section>
  );
};

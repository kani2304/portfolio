import React from 'react';
import { portfolioData } from '../../data/portfolio';
import { ChapterHeader } from '../manga/ChapterHeader';
import { MangaPanel } from '../manga/MangaPanel';
import { PanelNumber } from '../manga/PanelNumber';
import { SoundEffect } from '../manga/SoundEffect';
import { SpeechBubble } from '../manga/SpeechBubble';
import { MangaSpreadFolio } from '../manga/MangaSpreadFolio';
import { MarginNote } from '../manga/MarginNote';
import { Check, Terminal } from 'lucide-react';

export const ChapterOrigin: React.FC = () => {
  const { originPanels } = portfolioData;

  const [p1, p2, p3, p4, p5, p6] = originPanels;

  return (
    <section id="origin" className="py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto relative">
      {/* Tankōbon Volume Spread Running Folio */}
      <MangaSpreadFolio
        chapterNumber="CHAPTER 01"
        title="ORIGIN STORY // 創刊・起源篇"
        pageNumber="P.02-03"
      />

      <ChapterHeader
        chapterNumber="CHAPTER 01"
        kanjiTitle="第01章 // 起源"
        englishTitle="ORIGIN STORY"
        subtitle="The discipline to understand logic, algorithmic foundations, and the journey toward building scalable engineering systems."
        stampText="起源"
        stampSubtext="GENESIS"
      />

      {/* Asymmetric Manga Comic Spread (Not a generic grid!) */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
        {/* PANEL 01: THE SPARK (md:col-span-7) */}
        <MangaPanel
          className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between"
          variant="card"
          borderWidth="thick"
          shadow="normal"
          registrationMarks
        >
          <div>
            <div className="flex items-center justify-between border-b-2 border-ink-900 pb-3 mb-4">
              <PanelNumber number={p1.panelNumber} kanji={p1.kanji} variant="dark" />
              <SoundEffect text={p1.soundEffect || 'DOKI...'} size="sm" variant="ink" />
            </div>

            <span className="font-mono text-[10px] text-vermilion font-bold tracking-widest uppercase block mb-1">
              // {p1.tagline}
            </span>
            <h3 className="font-display text-3xl sm:text-4xl font-black text-ink-900 uppercase tracking-tight mb-3">
              {p1.title}
            </h3>

            <p className="font-sans text-xs sm:text-sm text-ink-800 leading-relaxed mb-4">
              {p1.narrative}
            </p>

            {p1.detailPoints && (
              <div className="space-y-1.5 mb-4 p-3 bg-paper border border-ink-900/30">
                {p1.detailPoints.map((point, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs font-mono text-ink-700">
                    <Check className="w-3.5 h-3.5 text-vermilion flex-shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="pt-2 border-t border-ink-900/10 flex flex-wrap items-center justify-between gap-2">
            <SpeechBubble speaker="AUTHOR NOTE" tailDirection="bottom-left">
              <span className="font-mono text-[11px] text-ink-900 font-semibold">
                {p1.annotation}
              </span>
            </SpeechBubble>
            <span className="font-mono text-[10px] text-muted tracking-wider">GENESIS ARC</span>
          </div>
        </MangaPanel>

        {/* PANEL 02: LEARNING TO BUILD / THE FORGE (md:col-span-5) */}
        <MangaPanel
          className="md:col-span-5 p-6 sm:p-8 flex flex-col justify-between bg-paper-card"
          variant="halftone"
          borderWidth="thick"
          shadow="normal"
          registrationMarks
        >
          <div>
            <div className="flex items-center justify-between border-b-2 border-ink-900 pb-3 mb-4">
              <PanelNumber number={p2.panelNumber} kanji={p2.kanji} variant="dark" />
              <SoundEffect text={p2.soundEffect || 'KACHI!'} size="sm" variant="vermilion" />
            </div>

            <span className="font-mono text-[10px] text-vermilion font-bold tracking-widest uppercase block mb-1">
              // {p2.tagline}
            </span>
            <h3 className="font-display text-3xl sm:text-4xl font-black text-ink-900 uppercase tracking-tight mb-3">
              {p2.title}
            </h3>

            {/* Simulated Algorithmic Terminal Block */}
            <div className="mb-4 p-3 bg-ink-900 text-paper font-mono text-[11px] border border-ink-900 shadow-ink-sm space-y-1">
              <div className="flex items-center gap-1.5 text-vermilion text-[10px] pb-1 border-b border-ink-800">
                <Terminal className="w-3 h-3" />
                <span>DSA_CORE // Java & C++</span>
              </div>
              <p className="text-paper/80 font-mono text-[10px] leading-relaxed">
                {"while (problem.hasChallenge()) {"}
                <br />
                &nbsp;&nbsp;{"optimize(TimeComplexity.O_N);"}
                <br />
                &nbsp;&nbsp;{"structure(OOP.SOLID);"}
                <br />
                {"}"}
              </p>
            </div>

            <p className="font-sans text-xs text-ink-800 leading-relaxed mb-4">
              {p2.narrative}
            </p>
          </div>

          <div className="pt-2 border-t border-ink-900/10">
            <MarginNote note="Mastering arrays, dynamic programming & graph traversal" author="LOG" />
          </div>
        </MangaPanel>

        {/* PANEL 03: THE WEB CANVAS (md:col-span-6) */}
        <MangaPanel
          className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between"
          variant="paper"
          borderWidth="thick"
          shadow="normal"
          registrationMarks
        >
          <div>
            <div className="flex items-center justify-between border-b-2 border-ink-900 pb-3 mb-4">
              <PanelNumber number={p3.panelNumber} kanji={p3.kanji} variant="dark" />
              <SoundEffect text={p3.soundEffect || 'SHWAAA!'} size="sm" variant="ink" />
            </div>

            <span className="font-mono text-[10px] text-vermilion font-bold tracking-widest uppercase block mb-1">
              // {p3.tagline}
            </span>
            <h3 className="font-display text-3xl sm:text-4xl font-black text-ink-900 uppercase tracking-tight mb-2">
              {p3.title}
            </h3>

            <p className="font-sans text-xs sm:text-sm text-ink-800 leading-relaxed mb-4">
              {p3.narrative}
            </p>

            <div className="grid grid-cols-2 gap-2 mb-4 p-3 bg-paper-card border border-ink-900/30">
              <div className="text-center p-2 bg-paper border border-ink-900/20">
                <span className="font-display text-2xl font-black text-ink-900 block leading-none">
                  5+
                </span>
                <span className="font-mono text-[9px] uppercase tracking-wider text-muted">
                  WEB APPS DEPLOYED
                </span>
              </div>
              <div className="text-center p-2 bg-paper border border-ink-900/20">
                <span className="font-display text-2xl font-black text-vermilion block leading-none">
                  &lt;1s
                </span>
                <span className="font-mono text-[9px] uppercase tracking-wider text-muted">
                  TARGET RESPONSE
                </span>
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-ink-900/10">
            <SpeechBubble speaker="REACT × TAILWIND" tailDirection="bottom-left">
              <span className="font-mono text-[11px] text-ink-900 font-semibold">
                Building responsive interfaces engineered for precision.
              </span>
            </SpeechBubble>
          </div>
        </MangaPanel>

        {/* PANEL 04: AI & MACHINE LEARNING (md:col-span-6) */}
        <MangaPanel
          className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between"
          variant="halftone"
          borderWidth="thick"
          shadow="normal"
          registrationMarks
        >
          <div>
            <div className="flex items-center justify-between border-b-2 border-ink-900 pb-3 mb-4">
              <PanelNumber number={p4.panelNumber} kanji={p4.kanji} variant="dark" />
              <SoundEffect text={p4.soundEffect || 'ZUUUN...'} size="sm" variant="ink" />
            </div>

            <span className="font-mono text-[10px] text-vermilion font-bold tracking-widest uppercase block mb-1">
              // {p4.tagline}
            </span>
            <h3 className="font-display text-3xl sm:text-4xl font-black text-ink-900 uppercase tracking-tight mb-2">
              {p4.title}
            </h3>

            <p className="font-sans text-xs sm:text-sm text-ink-800 leading-relaxed mb-4">
              {p4.narrative}
            </p>

            <div className="space-y-1.5 mb-4 p-3 bg-paper-card border border-ink-900/30 font-mono text-xs">
              <div className="flex items-center justify-between">
                <span className="text-muted">RECOMMENDER CORPUS:</span>
                <span className="font-bold text-ink-900">10,000+ ENTRIES</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted">CLASSIFIER ACCURACY:</span>
                <span className="font-bold text-vermilion">85% VERIFIED</span>
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-ink-900/10">
            <MarginNote note="scikit-learn · pandas · NumPy · Multi-parameter filtering" author="DATA" />
          </div>
        </MangaPanel>

        {/* PANEL 05: SPLASH PANEL — REAL-WORLD MISSIONS (md:col-span-8) */}
        <MangaPanel
          className="md:col-span-8 p-6 sm:p-8 flex flex-col justify-between bg-paper-card border-vermilion"
          variant="card"
          borderWidth="heavy"
          shadow="vermilion"
          registrationMarks
        >
          <div>
            <div className="flex flex-wrap items-center justify-between border-b-2 border-ink-900 pb-3 mb-4 gap-2">
              <PanelNumber number={p5.panelNumber} kanji={p5.kanji} variant="vermilion" />
              <SoundEffect text={p5.soundEffect || 'DOOOOM!'} size="md" variant="vermilion" />
            </div>

            <span className="font-mono text-xs text-vermilion font-bold tracking-widest uppercase block mb-1">
              // {p5.tagline} · FIELD OPERATIONS
            </span>
            <h3 className="font-display text-3xl sm:text-5xl font-black text-ink-900 uppercase tracking-tight mb-3">
              {p5.title}
            </h3>

            <p className="font-sans text-xs sm:text-sm text-ink-900 leading-relaxed mb-4 font-medium">
              {p5.narrative}
            </p>

            {/* 3 Real-World Sectors */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
              <div className="p-3 bg-paper border border-ink-900/40">
                <span className="font-mono text-[9px] text-vermilion font-bold uppercase block mb-0.5">
                  AEROSPACE
                </span>
                <span className="font-display text-lg uppercase font-bold block text-ink-900">
                  INDIA SPACE LAB
                </span>
                <p className="font-sans text-[11px] text-muted mt-1 leading-snug">
                  PID drone navigation & CanSat telemetry.
                </p>
              </div>

              <div className="p-3 bg-paper border border-ink-900/40">
                <span className="font-mono text-[9px] text-vermilion font-bold uppercase block mb-0.5">
                  INDUSTRIAL EDP
                </span>
                <span className="font-display text-lg uppercase font-bold block text-ink-900">
                  INDIAN RAILWAYS
                </span>
                <p className="font-sans text-[11px] text-muted mt-1 leading-snug">
                  BLW locomotive workflows & system reliability.
                </p>
              </div>

              <div className="p-3 bg-paper border border-ink-900/40">
                <span className="font-mono text-[9px] text-vermilion font-bold uppercase block mb-0.5">
                  RESEARCH
                </span>
                <span className="font-display text-lg uppercase font-bold block text-ink-900">
                  IIT (BHU), VARANASI
                </span>
                <p className="font-sans text-[11px] text-muted mt-1 leading-snug">
                  1st Place Exhibits Utthan & engineering docs.
                </p>
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-ink-900/10 flex items-center justify-between">
            <span className="font-mono text-[10px] text-vermilion font-bold uppercase tracking-wider">
              MISSION ARC COMPLETE ✓
            </span>
            <span className="font-mono text-[10px] text-muted">2026 FIELD OPS</span>
          </div>
        </MangaPanel>

        {/* PANEL 06: WHAT COMES NEXT (md:col-span-4) */}
        <MangaPanel
          className="md:col-span-4 p-6 sm:p-8 flex flex-col justify-between"
          variant="card"
          borderWidth="thick"
          shadow="normal"
          registrationMarks
        >
          <div>
            <div className="flex items-center justify-between border-b-2 border-ink-900 pb-3 mb-4">
              <PanelNumber number={p6.panelNumber} kanji={p6.kanji} variant="dark" />
              <SoundEffect text={p6.soundEffect || 'DON!!'} size="sm" variant="ink" />
            </div>

            <span className="font-mono text-[10px] text-vermilion font-bold tracking-widest uppercase block mb-1">
              // {p6.tagline}
            </span>
            <h3 className="font-display text-3xl font-black text-ink-900 uppercase tracking-tight mb-3">
              {p6.title}
            </h3>

            <p className="font-sans text-xs text-ink-800 leading-relaxed mb-4">
              {p6.narrative}
            </p>
          </div>

          <div className="pt-3 border-t border-ink-900/10">
            <SpeechBubble speaker="OUTLOOK" tailDirection="bottom-left">
              <span className="font-editorial italic text-xs font-semibold text-ink-900">
                "The codebase grows. The mission continues into scalable distributed horizons."
              </span>
            </SpeechBubble>
          </div>
        </MangaPanel>
      </div>
    </section>
  );
};

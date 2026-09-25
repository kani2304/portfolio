import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { portfolioData } from '../../data/portfolio';
import { ChapterHeader } from '../manga/ChapterHeader';
import { MangaPanel } from '../manga/MangaPanel';
import { PanelNumber } from '../manga/PanelNumber';
import { SoundEffect } from '../manga/SoundEffect';
import { JapaneseStamp } from '../manga/JapaneseStamp';
import { MangaSpreadFolio } from '../manga/MangaSpreadFolio';
import { MarginNote } from '../manga/MarginNote';
import { ShieldAlert, BrainCircuit, Hammer, CheckCircle } from 'lucide-react';
import { useSoundEffects } from '../../hooks/useSoundEffects';

export const BattlesSection: React.FC = () => {
  const { battles } = portfolioData;
  const [activeBattleId, setActiveBattleId] = useState<string>(battles[0].id);
  const { playClick, playStamp } = useSoundEffects();

  const activeBattle = battles.find((b) => b.id === activeBattleId) || battles[0];

  const timelineSteps = [
    {
      step: '01',
      title: 'THE PROBLEM',
      kanji: '課題',
      icon: ShieldAlert,
      variant: 'vermilion',
      content: activeBattle.problem,
      subtitle: 'System Challenge & Concurrency Bottleneck',
      isOutcome: false,
    },
    {
      step: '02',
      title: 'THE HYPOTHESIS',
      kanji: '仮説',
      icon: BrainCircuit,
      variant: 'ink',
      content: activeBattle.think,
      subtitle: 'Architectural Hypothesis & Decoupling Strategy',
      isOutcome: false,
    },
    {
      step: '03',
      title: 'THE IMPLEMENTATION',
      kanji: '実装',
      icon: Hammer,
      variant: 'ink',
      content: activeBattle.build,
      subtitle: 'Technical Execution & Pipeline Construction',
      isOutcome: false,
    },
    {
      step: '04',
      title: 'THE OUTCOME',
      kanji: '撃破',
      icon: CheckCircle,
      variant: 'outcome',
      content: activeBattle.solve,
      subtitle: 'Verified Resolution & Deterministic State',
      isOutcome: true,
    },
  ];

  return (
    <section id="battles" className="py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      {/* Running Manga Folio */}
      <MangaSpreadFolio
        chapterNumber="CHAPTER 05"
        title="TECHNICAL BATTLES // 決戦・激闘録"
        pageNumber="P.08-09"
      />

      <ChapterHeader
        chapterNumber="CHAPTER 05"
        kanjiTitle="決戦 // 激闘録"
        englishTitle="TECHNICAL BATTLES"
        subtitle="Engineering is combat against complexity — race conditions, live telemetry lag, and aerodynamics. Documenting the logic behind every victory."
        stampText="決闘"
        stampSubtext="COMBAT"
      />

      {/* Battle Selection Bar */}
      <div className="flex flex-wrap items-center gap-2 mb-8 border-b-2 border-ink-900 pb-4">
        <span className="font-mono text-xs text-vermilion font-bold tracking-widest uppercase mr-2">
          // SELECT CLASH:
        </span>
        {battles.map((battle) => {
          const isActive = battle.id === activeBattleId;
          return (
            <button
              key={battle.id}
              onClick={() => {
                playClick();
                playStamp();
                setActiveBattleId(battle.id);
              }}
              className={`px-3 py-2 font-mono text-xs uppercase tracking-wider transition-all duration-150 border-2 flex items-center gap-2 cursor-pointer ${
                isActive
                  ? 'bg-ink-900 text-paper border-ink-900 font-black shadow-ink'
                  : 'bg-paper text-ink-800 border-ink-900/40 hover:border-ink-900 hover:bg-paper-dark'
              }`}
            >
              <span className={isActive ? 'text-vermilion' : 'text-muted'}>
                [{battle.battleCode}]
              </span>
              <span>{battle.systemName}</span>
            </button>
          );
        })}
      </div>

      {/* Featured Active Battle Arena */}
      <MangaPanel
        className="p-6 sm:p-10 mb-10 bg-paper-card border-vermilion"
        variant="card"
        borderWidth="heavy"
        shadow="vermilion"
        registrationMarks
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={activeBattle.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
          >
            {/* Battle Arena Title Bar */}
            <div className="flex flex-wrap items-center justify-between border-b-2 border-ink-900 pb-4 mb-8 gap-4">
              <div className="flex items-center gap-3">
                <PanelNumber number={activeBattle.battleCode} variant="vermilion" />
                <div>
                  <span className="font-mono text-xs text-vermilion font-bold tracking-widest uppercase block">
                    SYSTEM ARENA: {activeBattle.systemName}
                  </span>
                  <h3 className="font-display text-2xl sm:text-4xl font-black text-ink-900 uppercase leading-none mt-1">
                    VS. {activeBattle.opponent}
                  </h3>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <SoundEffect
                  text={activeBattle.soundEffect}
                  size="lg"
                  variant="vermilion"
                />
                <JapaneseStamp kanji="撃破" subtext="RESOLVED" size="md" />
              </div>
            </div>

            {/* Scroll-Driven Engineering Timeline */}
            <div className="relative pl-6 sm:pl-10 md:pl-14 space-y-8 my-6">
              {/* Background Timeline Inking Spine */}
              <div
                className="absolute left-2.5 sm:left-4 md:left-6 top-4 bottom-4 w-[3px] bg-ink-900/20"
                aria-hidden="true"
              />

              {/* Animated Foreground Drawing Line */}
              <motion.div
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                className="absolute left-2.5 sm:left-4 md:left-6 top-4 bottom-4 w-[3px] bg-ink-900 origin-top"
                aria-hidden="true"
              />

              {/* Timeline Nodes (Problem -> Hypothesis -> Implementation -> Outcome) */}
              {timelineSteps.map((step, sIdx) => {
                const IconComponent = step.icon;

                return (
                  <motion.div
                    key={step.step}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{
                      duration: 0.45,
                      delay: sIdx * 0.15,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="relative"
                  >
                    {/* Node Pin Marker along the inking line */}
                    <div
                      className={`absolute -left-[35px] sm:-left-[43px] md:-left-[53px] top-4 w-7 h-7 sm:w-8 sm:h-8 rounded-full border-2 flex items-center justify-center shadow-ink-sm z-10 ${
                        step.isOutcome
                          ? 'bg-ink-900 text-paper border-vermilion ring-2 ring-vermilion/50'
                          : step.step === '01'
                          ? 'bg-paper text-vermilion border-ink-900'
                          : 'bg-paper text-ink-900 border-ink-900'
                      }`}
                      aria-hidden="true"
                    >
                      <IconComponent className="w-3.5 h-3.5" />
                    </div>

                    {/* Node Content Card */}
                    <div
                      className={`p-5 sm:p-6 border-2 transition-all shadow-ink-sm ${
                        step.isOutcome
                          ? 'bg-ink-900 text-paper border-ink-900 shadow-ink-lg'
                          : 'bg-paper text-ink-900 border-ink-900 hover:border-vermilion'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between border-b pb-2 mb-3 gap-2">
                        <div className="flex items-center gap-2">
                          <span
                            className={`font-mono text-xs font-black tracking-widest uppercase ${
                              step.isOutcome ? 'text-vermilion' : 'text-vermilion'
                            }`}
                          >
                            [{step.step}] · {step.title}
                          </span>
                          <span
                            className={`font-jp text-xs opacity-75 ${
                              step.isOutcome ? 'text-paper' : 'text-ink-600'
                            }`}
                          >
                            〔{step.kanji}〕
                          </span>
                        </div>
                        <span
                          className={`font-mono text-[10px] tracking-wider uppercase ${
                            step.isOutcome ? 'text-paper/70' : 'text-muted'
                          }`}
                        >
                          {step.subtitle}
                        </span>
                      </div>

                      <p
                        className={`font-sans text-xs sm:text-sm leading-relaxed ${
                          step.isOutcome ? 'text-paper font-medium' : 'text-ink-800'
                        }`}
                      >
                        {step.content}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Weapons Deployed & Author Margin Note */}
            <div className="pt-6 border-t-2 border-ink-900 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs text-muted uppercase font-bold">
                  WEAPONRY DEPLOYED:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {activeBattle.stack.map((item) => (
                    <span
                      key={item}
                      className="font-mono text-[10px] px-2.5 py-1 bg-paper border border-ink-900 text-ink-900 uppercase font-black shadow-ink-sm"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <MarginNote
                note="Deterministic state machine, verified throughput, zero unhandled errors"
                author="RESOLUTION METRIC"
              />
            </div>
          </motion.div>
        </AnimatePresence>
      </MangaPanel>

      {/* Secondary Battle Cards Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {battles.map((b) => {
          const isSelected = b.id === activeBattleId;
          return (
            <div
              key={b.id}
              onClick={() => {
                playClick();
                playStamp();
                setActiveBattleId(b.id);
              }}
              className={`p-4 border-2 transition-all cursor-pointer ${
                isSelected
                  ? 'bg-paper-card border-ink-900 shadow-ink'
                  : 'bg-paper border-ink-900/30 hover:border-ink-900 hover:bg-paper-card'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-xs font-bold text-vermilion">
                  [{b.battleCode}]
                </span>
                <span className="font-mono text-[10px] text-muted uppercase">
                  {b.systemName}
                </span>
              </div>
              <h4 className="font-display text-lg font-bold uppercase text-ink-900 mb-1 truncate">
                {b.opponent}
              </h4>
              <p className="font-sans text-[11px] text-ink-700 line-clamp-2">
                {b.problem}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
};

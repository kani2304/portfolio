import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../../data/portfolio';
import { ChapterHeader } from '../manga/ChapterHeader';
import { MangaPanel } from '../manga/MangaPanel';
import { PanelNumber } from '../manga/PanelNumber';
import { MangaSpreadFolio } from '../manga/MangaSpreadFolio';
import { MapPin, Calendar, CheckCircle2, Crosshair, Award } from 'lucide-react';

export const ChapterExperience: React.FC = () => {
  const { experiences } = portfolioData;

  return (
    <section id="field-experience" className="py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      <MangaSpreadFolio
        chapterNumber="CHAPTER 03"
        title="FIELD OPERATIONS // 実戦・現場録"
        pageNumber="P.06-07"
      />

      <ChapterHeader
        chapterNumber="CHAPTER 03"
        kanjiTitle="第03章 // 実戦"
        englishTitle="FIELD EXPERIENCE"
        subtitle="Dispatches from real-world operations — autonomous aerospace telemetry, railway EDP workflows, and academic research protocols."
        stampText="実戦"
        stampSubtext="FIELD OPS"
      />

      {/* Experience Timeline Arcs with Sequential Inking Spine */}
      <div className="relative pl-0 md:pl-8 space-y-12">
        {/* Continuous vertical manga timeline ink spine */}
        <div
          className="hidden md:block absolute left-2.5 top-6 bottom-6 w-[3px] bg-ink-900/30 -z-10"
          aria-hidden="true"
        />

        {experiences.map((exp, idx) => {
          return (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              {/* Timeline Pin Node on left spine */}
              <div
                className="hidden md:flex absolute -left-[35px] top-8 w-6 h-6 rounded-full bg-paper border-2 border-ink-900 items-center justify-center font-mono text-[9px] font-black text-vermilion shadow-ink-sm z-10"
                aria-hidden="true"
              >
                0{idx + 1}
              </div>

              <MangaPanel
                className="p-6 sm:p-8"
                variant={idx % 2 === 0 ? 'card' : 'halftone'}
                borderWidth="thick"
                shadow="normal"
                registrationMarks
              >
                {/* Mission Header */}
                <div className="flex flex-wrap items-center justify-between border-b-2 border-ink-900 pb-3 mb-5 gap-2">
                  <div className="flex items-center gap-2.5">
                    <PanelNumber
                      number={exp.missionNumber}
                      volume="EXP"
                      variant={idx === 0 ? 'vermilion' : 'dark'}
                    />
                    <span className="font-mono text-xs text-vermilion font-bold tracking-widest uppercase">
                      // {exp.arcTitle}
                    </span>
                  </div>

                  <div className="flex items-center gap-4 text-xs font-mono text-muted">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-ink-900" />
                      <span>{exp.period}</span>
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-ink-900" />
                      <span>{exp.location}</span>
                    </span>
                  </div>
                </div>

                {/* Title & Role Header */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start mb-6">
                  <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-r-2 border-ink-900/20 pb-4 lg:pb-0 lg:pr-6">
                    <span className="font-mono text-[10px] text-muted uppercase tracking-widest block font-bold">
                      ORGANIZATION // 所属機関
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl font-black uppercase text-ink-900 leading-tight mb-2">
                      {exp.organization}
                    </h3>

                    <div className="inline-block p-2 bg-paper border border-ink-900 mb-3">
                      <span className="font-mono text-xs text-vermilion font-bold uppercase block">
                        {exp.role}
                      </span>
                      <span className="font-mono text-[10px] text-muted uppercase">
                        CLASSIFICATION: {exp.type}
                      </span>
                    </div>

                    <p className="font-sans text-xs sm:text-sm text-ink-700 leading-relaxed">
                      {exp.summary}
                    </p>
                  </div>

                  {/* Summary Deliverables */}
                  <div className="lg:col-span-7 space-y-4">
                    <span className="font-mono text-[10px] uppercase font-bold text-ink-900 tracking-widest block">
                      // FIELD DELIVERABLES BREAKDOWN
                    </span>
                    <ul className="space-y-2">
                      {exp.deliverables.map((item, dIdx) => (
                        <li
                          key={dIdx}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-ink-800 font-sans"
                        >
                          <CheckCircle2 className="w-4 h-4 text-vermilion flex-shrink-0 mt-0.5" />
                          <span className="leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Structured Sub-Mission Cards Grid */}
                {exp.missions && exp.missions.length > 0 && (
                  <div className="border-t-2 border-ink-900 pt-5 mt-4">
                    <div className="flex items-center gap-2 mb-3">
                      <Crosshair className="w-4 h-4 text-vermilion" />
                      <span className="font-mono text-xs font-bold text-ink-900 uppercase tracking-widest">
                        TACTICAL MISSION LOGS ({exp.missions.length} PHASES)
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                      {exp.missions.map((m, mIdx) => (
                        <div
                          key={mIdx}
                          className="p-3.5 bg-paper border-2 border-ink-900/60 shadow-ink-sm flex flex-col justify-between hover:border-ink-900 transition-colors"
                        >
                          <div>
                            <div className="flex items-center justify-between border-b border-ink-900/20 pb-1.5 mb-2">
                              <span className="font-mono text-[9px] font-black bg-ink-900 text-paper px-1.5 py-0.5 tracking-wider uppercase">
                                {m.code}
                              </span>
                              <span className="font-mono text-[9px] font-bold text-vermilion flex items-center gap-1">
                                <Award className="w-3 h-3" />
                                {m.metric}
                              </span>
                            </div>

                            <h4 className="font-display text-sm font-black uppercase text-ink-900 tracking-tight leading-snug mb-1.5">
                              {m.title}
                            </h4>

                            <p className="font-sans text-[11px] text-ink-700 leading-relaxed">
                              {m.detail}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Skills Applied Tags */}
                <div className="pt-4 mt-4 border-t border-ink-900/20 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {exp.skillsApplied.map((skill) => (
                      <span
                        key={skill}
                        className="font-mono text-[10px] uppercase px-2 py-0.5 bg-paper border border-ink-900/40 text-ink-800 font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  <span className="font-mono text-[10px] text-muted tracking-widest uppercase">
                    LOGGED ARCHIVE
                  </span>
                </div>
              </MangaPanel>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

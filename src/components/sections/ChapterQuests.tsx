import React from 'react';
import { motion } from 'framer-motion';
import type { ProjectCaseStudy } from '../../types/portfolio';
import { ChapterHeader } from '../manga/ChapterHeader';
import { PanelNumber } from '../manga/PanelNumber';
import { SoundEffect } from '../manga/SoundEffect';
import { MangaSpreadFolio } from '../manga/MangaSpreadFolio';
import { ArrowRight, ShieldAlert, Cpu, ExternalLink } from 'lucide-react';
import { GithubIcon } from '../ui/Icons';
import { useSoundEffects } from '../../hooks/useSoundEffects';
import { ArgumentMentorVisual } from '../projects/ArgumentMentorVisual';
import { PredictXVisual } from '../projects/PredictXVisual';
import { BhaukaalflixVisual } from '../projects/BhaukaalflixVisual';
import { DiabetesPredictorVisual } from '../projects/DiabetesPredictorVisual';

interface ChapterQuestsProps {
  projects: ProjectCaseStudy[];
  onSelectProject: (project: ProjectCaseStudy) => void;
}

export const ChapterQuests: React.FC<ChapterQuestsProps> = ({
  projects,
  onSelectProject,
}) => {
  const { playClick } = useSoundEffects();

  const renderProjectVisual = (projectId: string) => {
    switch (projectId) {
      case 'argument-mentor':
        return <ArgumentMentorVisual />;
      case 'predictx':
        return <PredictXVisual />;
      case 'bhaukaalflix':
        return <BhaukaalflixVisual />;
      case 'diabetes-predictor':
        return <DiabetesPredictorVisual />;
      default:
        return null;
    }
  };

  return (
    <section id="quests" className="py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      {/* Running Manga Folio */}
      <MangaSpreadFolio
        chapterNumber="CHAPTER 02"
        title="QUEST ARCS // 探求・作戦録"
        pageNumber="P.04-05"
      />

      <ChapterHeader
        chapterNumber="CHAPTER 02"
        kanjiTitle="第02章 // 探求"
        englishTitle="QUESTS & ARCS"
        subtitle="Featured engineering operations — real-time debate synchronization, industrial IoT telemetry, recommendation matrix, and classification pipelines."
        stampText="作戦"
        stampSubtext="PROJECTS"
      />

      {/* Featured Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((project, idx) => {
          return (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 24, scale: 0.985 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.12, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4, scale: 1.008, transition: { duration: 0.22, ease: 'easeOut' } }}
              data-cursor="project"
              data-project-card="true"
              onClick={() => {
                playClick();
                onSelectProject(project);
              }}
              className="group relative bg-paper-card border-2 border-ink-900 hover:border-vermilion p-5 sm:p-7 flex flex-col justify-between shadow-ink hover:shadow-ink-lg transition-colors duration-300 cursor-pointer will-change-transform"
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  playClick();
                  onSelectProject(project);
                }
              }}
              aria-label={`Open dossier for ${project.title}`}
            >
              {/* Corner registration crosshairs */}
              <span className="absolute top-1.5 left-2 font-mono text-[9px] text-muted/30 select-none pointer-events-none">
                +
              </span>
              <span className="absolute top-1.5 right-2 font-mono text-[9px] text-muted/30 select-none pointer-events-none">
                +
              </span>
              <span className="absolute bottom-1.5 left-2 font-mono text-[9px] text-muted/30 select-none pointer-events-none">
                +
              </span>
              <span className="absolute bottom-1.5 right-2 font-mono text-[9px] text-muted/30 select-none pointer-events-none">
                +
              </span>

              {/* Active edge vermilion ink line */}
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-vermilion transform scale-y-0 group-hover:scale-y-100 transition-transform duration-260 origin-top pointer-events-none" />

              <div>
                {/* Header: Quest number & Arc Name */}
                <div className="flex items-center justify-between border-b-2 border-ink-900 pb-3 mb-4">
                  <div className="flex items-center gap-2">
                    <PanelNumber
                      number={project.chapterNumber}
                      volume="ARC"
                      variant={idx === 0 ? 'vermilion' : 'dark'}
                    />
                    <span className="font-mono text-[10px] text-vermilion font-bold tracking-widest uppercase">
                      // {project.arcName}
                    </span>
                  </div>

                  <SoundEffect
                    text={idx === 0 ? 'CLASH!' : idx === 1 ? 'STREAM!' : idx === 2 ? 'QUERY!' : 'FIT!'}
                    size="sm"
                    variant="ink"
                  />
                </div>

                {/* 1. VISUAL EVIDENCE MOCKUP (Scales 1.02 on hover with top accent line) */}
                <div className="mb-5 overflow-hidden border border-ink-900/30 transition-transform duration-300 ease-out group-hover:scale-[1.02] relative">
                  {renderProjectVisual(project.id)}
                  <div className="absolute top-0 left-0 right-0 h-1 bg-vermilion transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                </div>

                {/* Project Title & Category */}
                <span className="font-mono text-[10px] text-muted tracking-wider uppercase font-bold block mb-1">
                  CATEGORY: {project.category}
                </span>

                <h3 className="font-display text-2xl sm:text-3xl font-black text-ink-900 uppercase tracking-tight mb-2 group-hover:text-vermilion transition-colors">
                  {project.title}
                </h3>

                <p className="font-editorial italic text-sm sm:text-base text-ink-700 mb-3 leading-snug">
                  "{project.subtitle}"
                </p>

                {/* Concise Problem & Solution Block */}
                <div className="space-y-2 mb-4 text-xs font-sans">
                  <div className="p-2.5 bg-paper border-l-2 border-ink-900">
                    <span className="font-mono text-[10px] font-bold text-vermilion block uppercase tracking-wide">
                      PROBLEM:
                    </span>
                    <p className="text-ink-800 leading-relaxed text-[11px] sm:text-xs">
                      {project.problem}
                    </p>
                  </div>

                  <div className="p-2.5 bg-paper border-l-2 border-vermilion">
                    <span className="font-mono text-[10px] font-bold text-ink-900 block uppercase tracking-wide">
                      SOLUTION & ARCHITECTURE:
                    </span>
                    <p className="text-ink-800 leading-relaxed text-[11px] sm:text-xs">
                      {project.idea}
                    </p>
                  </div>
                </div>

                {/* Verified Architecture Flow */}
                <div className="mb-4 p-2.5 bg-paper-panel border border-ink-900/30">
                  <div className="flex items-center gap-1.5 font-mono text-[9px] text-vermilion font-bold uppercase tracking-widest mb-1.5">
                    <Cpu className="w-3 h-3" />
                    <span>SYSTEM ARCHITECTURE:</span>
                  </div>
                  <div className="grid grid-cols-1 gap-1">
                    {project.architecture.slice(0, 2).map((layer, lIdx) => (
                      <div key={lIdx} className="font-mono text-[10px] text-ink-800 flex items-start gap-1">
                        <span className="text-vermilion font-bold">0{lIdx + 1}.</span>
                        <span className="truncate">{layer}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Verified Results Highlights */}
                <div className="space-y-1 mb-4 p-2.5 bg-paper/60 border border-ink-900/20">
                  <span className="font-mono text-[9px] font-bold text-ink-900 block uppercase tracking-wider mb-1">
                    VERIFIED RESULT:
                  </span>
                  {project.result.slice(0, 2).map((res, rIdx) => (
                    <div key={rIdx} className="font-sans text-[11px] text-ink-800 flex items-start gap-1.5">
                      <span className="text-vermilion font-bold">▸</span>
                      <span className="leading-snug">{res}</span>
                    </div>
                  ))}
                </div>

                {/* Disclaimer pill if needed */}
                {project.disclaimer && (
                  <div className="mb-4 p-2 bg-vermilion/10 border-l-2 border-vermilion flex items-center gap-1.5 text-[10px] font-sans text-ink-800">
                    <ShieldAlert className="w-3.5 h-3.5 text-vermilion flex-shrink-0" />
                    <span className="truncate">ML research project · Not medical advice</span>
                  </div>
                )}
              </div>

              {/* Bottom: Tech stack pills & Open Case Study CTA */}
              <div className="pt-3 border-t-2 border-ink-900 mt-2">
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-[10px] px-2 py-0.5 bg-paper border border-ink-900/40 text-ink-700 uppercase font-semibold"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="p-1.5 border-2 border-ink-900 bg-paper hover:bg-ink-900 hover:text-paper transition-colors shadow-ink-sm"
                        title="GitHub Repository"
                        aria-label={`${project.title} GitHub repository`}
                      >
                        <GithubIcon className="w-3.5 h-3.5" />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="p-1.5 border-2 border-ink-900 bg-paper hover:bg-ink-900 hover:text-paper transition-colors shadow-ink-sm"
                        title="Live Demonstration"
                        aria-label={`${project.title} Live demonstration`}
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>

                  <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase font-bold text-ink-900 group-hover:text-vermilion tracking-wider">
                    <span>OPEN FULL DOSSIER</span>
                    <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1.5 transition-transform" />
                  </span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { ProjectCaseStudy } from '../../types/portfolio';
import { X, ExternalLink, ShieldAlert, Cpu, CheckCircle2, Flame } from 'lucide-react';
import { GithubIcon } from './Icons';
import { JapaneseStamp } from '../manga/JapaneseStamp';
import { SoundEffect } from '../manga/SoundEffect';
import { ArgumentMentorVisual } from '../projects/ArgumentMentorVisual';
import { PredictXVisual } from '../projects/PredictXVisual';
import { BhaukaalflixVisual } from '../projects/BhaukaalflixVisual';
import { DiabetesPredictorVisual } from '../projects/DiabetesPredictorVisual';

interface ProjectModalProps {
  project: ProjectCaseStudy | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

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
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-ink-950/80 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-paper-card ink-border-thick shadow-ink-xl p-5 sm:p-8 text-ink-900 focus:outline-none"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Header Row */}
            <div className="flex items-start justify-between border-b-2 border-ink-900 pb-4 mb-6">
              <div>
                <motion.div
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.1 }}
                  className="flex items-center gap-2 font-mono text-xs text-vermilion font-bold tracking-widest uppercase mb-1"
                >
                  <span>{project.chapterNumber}</span>
                  <span className="text-ink-900">//</span>
                  <span className="text-ink-700">{project.arcName}</span>
                </motion.div>
                <h3
                  id="modal-title"
                  className="font-display text-3xl sm:text-4xl md:text-5xl uppercase font-black text-ink-900 leading-none"
                >
                  {project.title}
                </h3>
                <p className="font-editorial italic text-base sm:text-lg text-ink-700 mt-1">
                  {project.subtitle}
                </p>
              </div>

              <button
                onClick={onClose}
                className="p-2 border-2 border-ink-900 bg-paper hover:bg-ink-900 hover:text-paper transition-colors shadow-ink-sm cursor-pointer"
                aria-label="Close dossier"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Tech Badges */}
            <div className="flex flex-wrap gap-2 mb-6">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="font-mono text-xs uppercase px-2.5 py-1 bg-paper border border-ink-900 font-bold tracking-wider"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Live Visual Evidence */}
            <div className="mb-6">
              <div className="flex items-center justify-between pb-1 mb-2 border-b border-ink-900/20">
                <span className="font-mono text-xs font-bold text-ink-900 uppercase">
                  [00] LIVE INTERACTIVE ARCHITECTURE & TELEMETRY
                </span>
                <span className="font-mono text-[10px] text-vermilion font-bold">SYSTEM INTERFACE</span>
              </div>
              <div className="border-2 border-ink-900 shadow-ink-sm">
                {renderProjectVisual(project.id)}
              </div>
            </div>

            {/* Structured Dossier Story Progression */}
            <div className="space-y-6">
              {/* STAGE 01 & 02: THE CHALLENGE & THE CONCEPT */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-paper border-2 border-ink-900 relative">
                  <div className="flex items-center justify-between pb-2 mb-2 border-b border-ink-900/20">
                    <span className="font-mono text-xs font-bold text-vermilion uppercase">
                      [01] THE PROBLEM
                    </span>
                    <SoundEffect text="ALERT" size="sm" variant="vermilion" />
                  </div>
                  <h4 className="font-display text-lg uppercase font-bold text-ink-900 mb-1">
                    System Challenge
                  </h4>
                  <p className="font-sans text-xs sm:text-sm text-ink-700 leading-relaxed">
                    {project.problem}
                  </p>
                </div>

                <div className="p-4 bg-paper border-2 border-ink-900 relative">
                  <div className="flex items-center justify-between pb-2 mb-2 border-b border-ink-900/20">
                    <span className="font-mono text-xs font-bold text-ink-900 uppercase">
                      [02] THE APPROACH
                    </span>
                    <SoundEffect text="IDEA" size="sm" variant="ink" />
                  </div>
                  <h4 className="font-display text-lg uppercase font-bold text-ink-900 mb-1">
                    Architectural Strategy
                  </h4>
                  <p className="font-sans text-xs sm:text-sm text-ink-700 leading-relaxed">
                    {project.idea}
                  </p>
                </div>
              </div>

              {/* STAGE 03: ARCHITECTURE */}
              <div className="p-4 sm:p-5 bg-paper-panel border-2 border-ink-900">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <Cpu className="w-4 h-4 text-vermilion" />
                    <h4 className="font-display text-xl uppercase font-bold text-ink-900">
                      [03] System Architecture
                    </h4>
                  </div>
                  <span className="font-mono text-[10px] text-muted">DATA FLOW</span>
                </div>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {project.architecture.map((layer, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-2 text-xs font-mono p-2 bg-paper-card border border-ink-900/30"
                    >
                      <span className="text-vermilion font-bold font-mono">0{index + 1}.</span>
                      <span className="text-ink-800">{layer}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* STAGE 04 & 05: THE ENGINEERING BATTLE & THE RESOLUTION */}
              <div className="p-5 bg-ink-900 text-paper border-2 border-ink-900 relative overflow-hidden">
                <div className="absolute top-2 right-4 opacity-30 select-none">
                  <SoundEffect text="CLASH!" size="lg" variant="vermilion" />
                </div>
                <div className="relative z-10">
                  <div className="flex items-center gap-2 text-vermilion mb-1 font-mono text-xs font-bold uppercase tracking-wider">
                    <Flame className="w-4 h-4" />
                    <span>[04] TECHNICAL BATTLE & OBSTACLE</span>
                  </div>
                  <h4 className="font-display text-2xl uppercase font-bold tracking-wide mb-2 text-paper">
                    {project.theBattle.challenge}
                  </h4>
                  <p className="font-sans text-xs sm:text-sm text-paper/80 mb-4 leading-relaxed">
                    {project.theBattle.obstacle}
                  </p>

                  <div className="p-3.5 bg-ink-800 border-l-4 border-vermilion">
                    <span className="font-mono text-[10px] text-vermilion font-bold uppercase tracking-widest block mb-1">
                      [05] TECHNICAL RESOLUTION
                    </span>
                    <p className="font-sans text-xs sm:text-sm text-paper leading-relaxed font-medium">
                      {project.theSolution}
                    </p>
                  </div>
                </div>
              </div>

              {/* STAGE 06: RESULTS */}
              <div className="p-4 bg-paper border-2 border-ink-900">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-vermilion" />
                    <h4 className="font-display text-xl uppercase font-bold text-ink-900">
                      [06] Verified Results
                    </h4>
                  </div>
                  <JapaneseStamp kanji="完了" subtext="VERIFIED" size="sm" />
                </div>
                <ul className="space-y-2">
                  {project.result.map((item, index) => (
                    <li key={index} className="flex items-start gap-2.5 text-xs sm:text-sm text-ink-800 font-sans">
                      <span className="text-vermilion font-bold mt-0.5">▸</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Machine Learning Disclaimer if applicable */}
              {project.disclaimer && (
                <div className="mb-6 p-3 bg-vermilion/5 border-2 border-vermilion flex items-start gap-2 text-xs font-sans text-ink-800">
                  <ShieldAlert className="w-4 h-4 text-vermilion flex-shrink-0 mt-0.5" />
                  <p>{project.disclaimer}</p>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t-2 border-ink-900">
                <div className="flex flex-wrap items-center gap-3">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      data-cursor="cta"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 bg-ink-900 text-paper font-mono text-xs uppercase font-bold tracking-wider hover:bg-vermilion transition-colors shadow-ink-sm cursor-pointer"
                    >
                      <GithubIcon className="w-4 h-4" />
                      <span>INSPECT REPO →</span>
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      data-cursor="cta"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 bg-paper text-ink-900 border-2 border-ink-900 font-mono text-xs uppercase font-bold tracking-wider hover:bg-ink-900 hover:text-paper transition-colors shadow-ink-sm cursor-pointer"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>LAUNCH TRANSMISSION →</span>
                    </a>
                  )}
                </div>

                <button
                  onClick={onClose}
                  data-cursor="cta"
                  className="font-mono text-xs text-muted hover:text-ink-900 uppercase tracking-widest font-bold cursor-pointer"
                >
                  [ CLOSE CHAPTER ]
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

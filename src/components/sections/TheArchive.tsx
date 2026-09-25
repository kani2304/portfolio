import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../../data/portfolio';
import { ChapterHeader } from '../manga/ChapterHeader';
import { MangaPanel } from '../manga/MangaPanel';
import { MangaSpreadFolio } from '../manga/MangaSpreadFolio';
import { ExternalLink, FolderGit2 } from 'lucide-react';
import { GithubIcon } from '../ui/Icons';
import { useSoundEffects } from '../../hooks/useSoundEffects';

export const TheArchive: React.FC = () => {
  const { archive } = portfolioData;
  const { playClick } = useSoundEffects();

  return (
    <section id="archive" className="py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      <MangaSpreadFolio
        chapterNumber="CHAPTER 07"
        title="THE ARCHIVE // 資料室・記録録"
        pageNumber="P.12-13"
      />

      <ChapterHeader
        chapterNumber="CHAPTER 07"
        kanjiTitle="記録 // 資料室"
        englishTitle="THE ARCHIVE"
        subtitle="Collaborative builds, hackathon transmissions, and peripheral GitHub repositories — completely distinct from primary quest arcs."
        stampText="記録"
        stampSubtext="ARCHIVE"
      />

      {/* Archive Header Strip */}
      <div className="flex flex-wrap items-center justify-between p-4 bg-paper-panel border-2 border-ink-900 mb-8 gap-4 shadow-ink-sm">
        <div className="flex items-center gap-3">
          <FolderGit2 className="w-5 h-5 text-vermilion" />
          <div>
            <span className="font-mono text-xs font-bold text-ink-900 uppercase block">
              GITHUB ARTIFACT & COLLAB REPOSITORY
            </span>
            <span className="font-mono text-[11px] text-muted">
              {archive.totalReposLabel} · USER: @{archive.githubUsername}
            </span>
          </div>
        </div>

        <a
          href={archive.githubProfileUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={playClick}
          className="group inline-flex items-center gap-2 px-4 py-2 bg-ink-900 text-paper font-mono text-xs uppercase font-bold tracking-wider hover:bg-vermilion transition-all shadow-ink-sm"
        >
          <GithubIcon className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform duration-200" />
          <span>VIEW GITHUB</span>
          <span className="transform group-hover:translate-x-1 transition-transform duration-200">
            →
          </span>
        </a>
      </div>

      {/* Compact Archive Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {archive.repos.map((repo, idx) => (
          <motion.div
            key={repo.name}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
            data-cursor="archive"
          >
            <MangaPanel
              className="p-5 flex flex-col justify-between group cursor-pointer h-full"
              variant="card"
              borderWidth="normal"
              shadow="sm"
              interactive
              onClick={() => {
                playClick();
                window.open(repo.url, '_blank', 'noopener,noreferrer');
              }}
            >
            <div>
              <div className="flex items-center justify-between border-b border-ink-900/20 pb-2 mb-3">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="font-mono text-[10px] text-vermilion font-bold uppercase tracking-wider">
                    {repo.language}
                  </span>
                  {repo.isCollab && (
                    <span className="font-mono text-[8px] px-1.5 py-0.5 bg-ink-900 text-paper uppercase font-black tracking-wider">
                      COLLAB // 協働
                    </span>
                  )}
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-muted group-hover:text-vermilion transition-colors" />
              </div>

              <h4 className="font-display text-xl uppercase font-bold text-ink-900 mb-1 truncate group-hover:text-vermilion transition-colors">
                {repo.name}
              </h4>

              {repo.collabNote && (
                <span className="inline-block font-mono text-[9px] text-vermilion font-bold uppercase tracking-widest mb-2">
                  // {repo.collabNote}
                </span>
              )}

              <p className="font-sans text-xs text-ink-700 leading-relaxed line-clamp-3 mb-4">
                {repo.description}
              </p>
            </div>

            <div className="pt-3 border-t border-ink-900/10 flex flex-wrap gap-1">
              {repo.tags.map((tag) => (
                <span
                  key={tag}
                  className="font-mono text-[9px] px-1.5 py-0.5 bg-paper border border-ink-900/30 text-muted uppercase"
                >
                  #{tag}
                </span>
              ))}
            </div>
            </MangaPanel>
          </motion.div>
        ))}
      </div>

      {/* Bottom Compact Footer Link */}
      <div className="mt-8 text-center">
        <a
          href={archive.githubProfileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group font-mono text-xs uppercase font-bold tracking-widest text-ink-900 hover:text-vermilion inline-flex items-center gap-1.5 transition-colors"
        >
          <span>EXPLORE COMPLETE GIT REPOSITORY ARCHIVE ON GITHUB ({archive.totalReposLabel})</span>
          <span className="transform group-hover:translate-x-1 transition-transform duration-200">
            →
          </span>
        </a>
      </div>
    </section>
  );
};

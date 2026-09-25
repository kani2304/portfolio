import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { portfolioData } from '../../data/portfolio';
import { ChapterHeader } from '../manga/ChapterHeader';
import { MangaPanel } from '../manga/MangaPanel';
import { MangaSpreadFolio } from '../manga/MangaSpreadFolio';

export const TheArsenal: React.FC = () => {
  const { arsenal } = portfolioData;
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', ...arsenal.map((cat) => cat.category)];

  const filteredCategories =
    selectedCategory === 'All'
      ? arsenal
      : arsenal.filter((cat) => cat.category === selectedCategory);

  return (
    <section id="arsenal" className="py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      <MangaSpreadFolio
        chapterNumber="CHAPTER 04"
        title="THE ARSENAL // 兵器庫・武装録"
        pageNumber="P.07-08"
      />

      <ChapterHeader
        chapterNumber="CHAPTER 04"
        kanjiTitle="兵器庫 // 武装"
        englishTitle="THE ARSENAL"
        subtitle="The verified technical weaponry — indexed strictly by contextual architecture and real-world deployment."
        stampText="装備"
        stampSubtext="ARSENAL"
      />

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2 mb-8 border-b-2 border-ink-900 pb-4">
        <span className="font-mono text-xs text-vermilion font-bold tracking-widest uppercase mr-2">
          // FILTER:
        </span>
        {categories.map((cat) => {
          const isActive = selectedCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1 font-mono text-xs uppercase tracking-wider transition-all border cursor-pointer ${
                isActive
                  ? 'bg-ink-900 text-paper border-ink-900 font-bold shadow-ink-sm'
                  : 'bg-paper text-ink-700 border-ink-900/30 hover:border-ink-900'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Arsenal Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <AnimatePresence mode="popLayout">
          {filteredCategories.map((category) => (
            <MangaPanel
              key={category.category}
              className="p-6 flex flex-col justify-between"
              variant="card"
              borderWidth="normal"
              shadow="normal"
              registrationMarks
            >
              <div>
                {/* Category Header */}
                <div className="flex items-center justify-between border-b-2 border-ink-900 pb-3 mb-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-jp text-xs font-bold text-vermilion">
                        〔{category.kanji}〕
                      </span>
                      <h3 className="font-display text-2xl uppercase font-black text-ink-900 tracking-tight">
                        {category.category}
                      </h3>
                    </div>
                    <p className="font-sans text-xs text-muted mt-0.5">
                      {category.description}
                    </p>
                  </div>
                </div>

                {/* Skill Cards with Contextual Application (No fake percentages) */}
                <div className="space-y-2.5">
                  {category.skills.map((skill, sIdx) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, x: -6 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: sIdx * 0.05 }}
                      whileHover={{ y: -2, transition: { duration: 0.15 } }}
                      className="p-2.5 bg-paper border border-ink-900/30 hover:border-ink-900 transition-colors flex items-start justify-between gap-3 shadow-sm hover:shadow-ink-sm"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-bold text-ink-900 uppercase">
                            {skill.name}
                          </span>
                          {skill.tier && (
                            <span
                              className={`font-mono text-[9px] px-1.5 py-0.2 uppercase font-semibold ${
                                skill.tier === 'Core'
                                  ? 'bg-ink-900 text-paper'
                                  : skill.tier === 'Advanced'
                                  ? 'bg-vermilion text-paper'
                                  : 'bg-paper-panel text-ink-800 border border-ink-900/40'
                              }`}
                            >
                              {skill.tier}
                            </span>
                          )}
                        </div>
                        <p className="font-sans text-[11px] text-ink-700 mt-0.5 leading-snug">
                          {skill.context}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-ink-900/10 flex items-center justify-between font-mono text-[10px] text-muted uppercase">
                <span>DEPLOYED IN PRODUCTION & RESEARCH</span>
                <span>VERIFIED</span>
              </div>
            </MangaPanel>
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
};

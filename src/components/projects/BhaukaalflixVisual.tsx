import React from 'react';

export const BhaukaalflixVisual: React.FC = () => {
  return (
    <div className="w-full bg-paper-panel border-2 border-ink-900 overflow-hidden relative font-mono select-none">
      {/* Top Application Bar */}
      <div className="bg-ink-900 text-paper px-3 py-1.5 flex items-center justify-between text-[11px] border-b border-ink-900">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-vermilion" />
          <span className="font-bold tracking-wider">BHAUKAALFLIX MATRIX</span>
          <span className="text-paper/60 text-[9px] hidden sm:inline">// 10K+ DATASET</span>
        </div>
        <div className="flex items-center gap-2 text-[10px]">
          <span className="px-1.5 py-0.5 bg-paper/20 rounded font-bold text-paper">
            PANDAS VECTORIZED
          </span>
          <span className="text-paper/70 hidden sm:inline">FLASK API</span>
        </div>
      </div>

      {/* Discovery Knobs & Movie Match Cards */}
      <div className="p-3 bg-paper space-y-2">
        {/* Filter Sliders / Tags */}
        <div className="flex items-center justify-between border-b border-ink-900/20 pb-1.5 text-[9px] text-ink-700">
          <div className="flex gap-1.5">
            <span className="px-1.5 py-0.5 bg-ink-900 text-paper font-bold">GENRE: SCI-FI</span>
            <span className="px-1.5 py-0.5 bg-paper-card border border-ink-900/30 text-ink-800">RATING &gt; 8.0</span>
          </div>
          <span className="text-vermilion font-bold">COSINE SIMILARITY</span>
        </div>

        {/* Recommended Movie Cards Grid */}
        <div className="grid grid-cols-3 gap-2">
          <div className="p-2 bg-paper-card border border-ink-900/40 relative">
            <div className="w-full h-8 bg-ink-900/10 mb-1 flex items-center justify-center font-bold text-[8px] text-ink-700">
              FRAME #01
            </div>
            <div className="font-bold text-[9px] text-ink-900 truncate">INTERSTELLAR</div>
            <div className="flex items-center justify-between text-[8px] text-muted mt-0.5">
              <span>2014</span>
              <span className="text-vermilion font-bold">98% MATCH</span>
            </div>
          </div>

          <div className="p-2 bg-paper-card border border-ink-900/40 relative">
            <div className="w-full h-8 bg-ink-900/10 mb-1 flex items-center justify-center font-bold text-[8px] text-ink-700">
              FRAME #02
            </div>
            <div className="font-bold text-[9px] text-ink-900 truncate">INCEPTION</div>
            <div className="flex items-center justify-between text-[8px] text-muted mt-0.5">
              <span>2010</span>
              <span className="text-vermilion font-bold">94% MATCH</span>
            </div>
          </div>

          <div className="p-2 bg-paper-card border border-ink-900/40 relative">
            <div className="w-full h-8 bg-ink-900/10 mb-1 flex items-center justify-center font-bold text-[8px] text-ink-700">
              FRAME #03
            </div>
            <div className="font-bold text-[9px] text-ink-900 truncate">THE MATRIX</div>
            <div className="flex items-center justify-between text-[8px] text-muted mt-0.5">
              <span>1999</span>
              <span className="text-vermilion font-bold">91% MATCH</span>
            </div>
          </div>
        </div>
      </div>

      {/* Pipeline Strip */}
      <div className="px-3 py-1.5 bg-paper-panel border-t border-ink-900/30 flex items-center justify-between text-[9px] text-ink-700">
        <div className="flex items-center gap-1.5">
          <span className="text-vermilion font-bold">▸</span>
          <span>PIPELINE: METADATA EXTRACTION ➔ COSINE MATRIX ➔ RANKED FEED</span>
        </div>
        <span className="font-bold text-ink-900">LATENCY: OPTIMIZED</span>
      </div>
    </div>
  );
};


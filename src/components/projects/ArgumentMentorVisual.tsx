import React from 'react';

export const ArgumentMentorVisual: React.FC = () => {
  return (
    <div className="w-full bg-paper-panel border-2 border-ink-900 overflow-hidden relative font-mono select-none">
      {/* Top Application Bar */}
      <div className="bg-ink-900 text-paper px-3 py-1.5 flex items-center justify-between text-[11px] border-b border-ink-900">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-vermilion animate-pulse" />
          <span className="font-bold tracking-wider">ROOM #ARG-8080</span>
          <span className="text-paper/60 text-[9px] hidden sm:inline">// DEBATE ARENA</span>
        </div>
        <div className="flex items-center gap-2 text-[10px]">
          <span className="px-1.5 py-0.5 bg-paper/20 rounded font-bold text-paper">
            WS: ACTIVE
          </span>
          <span className="text-paper/70 hidden sm:inline">SYNC: LOCKED</span>
        </div>
      </div>

      {/* Debate Arena Split View */}
      <div className="p-3 bg-paper grid grid-cols-2 gap-2 text-[10px]">
        {/* Affirmative Column */}
        <div className="border border-ink-900/30 p-2 bg-paper-card">
          <div className="flex items-center justify-between border-b border-ink-900/20 pb-1 mb-1.5">
            <span className="font-bold text-ink-900 uppercase tracking-wider text-[9px]">
              PRO [AFFIRMATIVE]
            </span>
            <span className="text-vermilion font-bold text-[9px]">SCORE: 42</span>
          </div>
          <div className="space-y-1.5">
            <div className="p-1.5 bg-paper border-l-2 border-ink-900 text-[9px] text-ink-800 leading-snug">
              <span className="text-vermilion font-bold">@debater_01:</span> Dynamic state sync prevents room collisions.
            </div>
            <div className="p-1.5 bg-paper border-l-2 border-ink-900 text-[9px] text-ink-800 leading-snug">
              <span className="text-vermilion font-bold">@debater_03:</span> Atomic updates guarantee monotonic votes.
            </div>
          </div>
        </div>

        {/* Counter / Negative Column */}
        <div className="border border-ink-900/30 p-2 bg-paper-card">
          <div className="flex items-center justify-between border-b border-ink-900/20 pb-1 mb-1.5">
            <span className="font-bold text-ink-900 uppercase tracking-wider text-[9px]">
              CON [NEGATIVE]
            </span>
            <span className="text-ink-600 font-bold text-[9px]">SCORE: 38</span>
          </div>
          <div className="space-y-1.5">
            <div className="p-1.5 bg-paper border-l-2 border-ink-500 text-[9px] text-ink-800 leading-snug">
              <span className="text-ink-700 font-bold">@debater_02:</span> Edge latency requires client-side reconciliation.
            </div>
            <div className="p-1.5 bg-paper border-l-2 border-ink-500 text-[9px] text-ink-800 leading-snug">
              <span className="text-ink-700 font-bold">@debater_04:</span> High packet load can stress standard queues.
            </div>
          </div>
        </div>
      </div>

      {/* Realtime Stream Footer Pipeline */}
      <div className="px-3 py-1.5 bg-paper-panel border-t border-ink-900/30 flex items-center justify-between text-[9px] text-ink-700">
        <div className="flex items-center gap-1.5">
          <span className="text-vermilion font-bold">▸</span>
          <span>PIPELINE: CLIENT ⇄ WS GATEWAY ⇄ MONGO ATOMIC OP</span>
        </div>
        <span className="font-bold text-ink-900">IDEMPOTENT: ON</span>
      </div>
    </div>
  );
};


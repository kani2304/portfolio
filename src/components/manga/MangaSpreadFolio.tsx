import React from 'react';

interface MangaSpreadFolioProps {
  volume?: string;
  chapterNumber: string;
  title: string;
  pageNumber: string;
  className?: string;
}

export const MangaSpreadFolio: React.FC<MangaSpreadFolioProps> = ({
  volume = 'VOL.01',
  chapterNumber,
  title,
  pageNumber,
  className = '',
}) => {
  return (
    <div
      className={`w-full flex items-center justify-between border-b-2 border-ink-900 pb-2 mb-8 font-mono text-[10px] sm:text-xs text-muted select-none uppercase tracking-widest ${className}`}
      aria-hidden="true"
    >
      {/* Left: Volume & Chapter Proof */}
      <div className="flex items-center gap-2">
        <span className="font-black text-ink-900 bg-paper-panel px-1.5 py-0.5 border border-ink-900/30">
          {volume}
        </span>
        <span className="text-ink-900 font-bold">// {chapterNumber}</span>
        <span className="hidden md:inline text-muted/60">· DEV TANKŌBON EDITION</span>
      </div>

      {/* Center: Running Chapter Name with Kanji */}
      <div className="hidden sm:flex items-center gap-2 text-ink-800 font-semibold">
        <span className="w-4 h-[1px] bg-ink-900/40" />
        <span>{title}</span>
        <span className="w-4 h-[1px] bg-ink-900/40" />
      </div>

      {/* Right: Registration crosshair & Page number */}
      <div className="flex items-center gap-2">
        <span className="text-vermilion font-bold font-mono">[{pageNumber}]</span>
        <span className="text-ink-900/40 font-mono">+</span>
      </div>
    </div>
  );
};


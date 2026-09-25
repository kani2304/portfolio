import React from 'react';
import { Pencil } from 'lucide-react';

interface MarginNoteProps {
  note: string;
  author?: string;
  className?: string;
  orientation?: 'horizontal' | 'vertical';
}

export const MarginNote: React.FC<MarginNoteProps> = ({
  note,
  author = 'DEV NOTE',
  className = '',
  orientation = 'horizontal',
}) => {
  if (orientation === 'vertical') {
    return (
      <div
        className={`hidden xl:flex items-center gap-2 font-mono text-[9px] text-muted tracking-widest uppercase select-none [writing-mode:vertical-rl] rotate-180 opacity-70 hover:opacity-100 transition-opacity ${className}`}
        aria-hidden="true"
      >
        <span className="text-vermilion font-bold">[{author}]</span>
        <span>{note}</span>
      </div>
    );
  }

  return (
    <div
      className={`inline-flex items-center gap-2 p-2 bg-paper-panel/60 border-l-2 border-vermilion text-[11px] font-sans italic text-ink-700 select-none ${className}`}
    >
      <Pencil className="w-3 h-3 text-vermilion flex-shrink-0 not-italic" />
      <span className="font-mono text-[9px] not-italic text-vermilion font-bold uppercase tracking-wider">
        {author}:
      </span>
      <span>{note}</span>
    </div>
  );
};


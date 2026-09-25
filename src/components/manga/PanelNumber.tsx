import React from 'react';

interface PanelNumberProps {
  number: string;
  volume?: string;
  kanji?: string;
  className?: string;
  variant?: 'dark' | 'light' | 'vermilion';
}

export const PanelNumber: React.FC<PanelNumberProps> = ({
  number,
  volume,
  kanji,
  className = '',
  variant = 'dark',
}) => {
  const variantStyles = {
    dark: 'bg-ink-900 text-paper border-ink-900',
    light: 'bg-paper text-ink-900 border-ink-900',
    vermilion: 'bg-vermilion text-paper border-vermilion',
  }[variant];

  return (
    <div
      className={`inline-flex items-center gap-1.5 font-mono text-[10px] tracking-widest uppercase px-2 py-0.5 border-2 font-bold select-none ${variantStyles} ${className}`}
    >
      {volume && <span className="opacity-70">{volume} //</span>}
      <span>{number}</span>
      {kanji && <span className="font-jp text-[11px] opacity-80 pl-0.5 font-normal">〔{kanji}〕</span>}
    </div>
  );
};


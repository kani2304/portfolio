import React from 'react';

interface SoundEffectProps {
  text: string;
  subtext?: string;
  variant?: 'vermilion' | 'ink' | 'subtle';
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'hero';
}

export const SoundEffect: React.FC<SoundEffectProps> = ({
  text,
  subtext,
  variant = 'ink',
  className = '',
  size = 'md',
}) => {
  const sizeStyles = {
    sm: 'text-xs tracking-wider',
    md: 'text-sm md:text-base tracking-widest font-black',
    lg: 'text-xl md:text-2xl tracking-widest font-black',
    hero: 'text-3xl md:text-5xl tracking-widest font-black',
  }[size];

  const variantStyles = {
    ink: 'text-ink-900 drop-shadow-[2px_2px_0px_#FAF7F0]',
    vermilion: 'text-vermilion drop-shadow-[2px_2px_0px_#111111]',
    subtle: 'text-muted/60',
  }[variant];

  return (
    <span
      className={`inline-block font-display transform -rotate-3 select-none pointer-events-none uppercase italic transition-transform hover:scale-110 ${sizeStyles} ${variantStyles} ${className}`}
      aria-hidden="true"
    >
      *{text}*
      {subtext && <span className="block font-mono text-[9px] not-italic tracking-wider opacity-70">[{subtext}]</span>}
    </span>
  );
};


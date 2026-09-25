import React from 'react';

interface JapaneseStampProps {
  kanji: string;
  subtext?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  shape?: 'square' | 'circle';
}

export const JapaneseStamp: React.FC<JapaneseStampProps> = ({
  kanji,
  subtext,
  size = 'md',
  className = '',
  shape = 'square',
}) => {
  const sizeStyles = {
    sm: 'w-10 h-10 text-xs border-[2px]',
    md: 'w-14 h-14 text-base border-[2.5px]',
    lg: 'w-20 h-20 text-xl border-[3px]',
  }[size];

  const shapeStyles = shape === 'circle' ? 'rounded-full' : 'rounded-sm';

  return (
    <div
      className={`relative inline-flex flex-col items-center justify-center font-jp font-black text-vermilion border-vermilion select-none uppercase tracking-widest transform -rotate-6 transition-transform hover:rotate-0 hover:scale-105 ${sizeStyles} ${shapeStyles} ${className}`}
      style={{
        boxShadow: 'inset 0 0 6px rgba(179, 38, 30, 0.25), 2px 2px 0px rgba(17, 17, 17, 0.2)',
      }}
      title={subtext || 'Hanko Seal'}
    >
      <span className="leading-none">{kanji}</span>
      {subtext && (
        <span className="font-mono text-[7px] tracking-tight leading-none mt-0.5 opacity-90 not-italic">
          {subtext}
        </span>
      )}
    </div>
  );
};


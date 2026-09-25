import React from 'react';

interface SpeechBubbleProps {
  children: React.ReactNode;
  speaker?: string;
  tailDirection?: 'bottom-left' | 'bottom-right' | 'none';
  variant?: 'dialogue' | 'thought' | 'whisper';
  className?: string;
}

export const SpeechBubble: React.FC<SpeechBubbleProps> = ({
  children,
  speaker,
  tailDirection = 'bottom-left',
  variant = 'dialogue',
  className = '',
}) => {
  const isThought = variant === 'thought';

  return (
    <div className={`relative inline-block ${className}`}>
      {speaker && (
        <span className="block font-mono text-[9px] uppercase tracking-wider text-muted mb-1 font-bold">
          // {speaker}
        </span>
      )}
      <div
        className={`relative bg-paper-card text-ink-900 border-2 border-ink-900 px-4 py-3 shadow-ink-sm ${
          isThought ? 'rounded-2xl border-dashed' : 'rounded-none'
        }`}
      >
        <div className="font-sans text-xs md:text-sm leading-relaxed font-medium">
          {children}
        </div>

        {/* Tail */}
        {tailDirection === 'bottom-left' && !isThought && (
          <div className="absolute -bottom-2.5 left-4 w-0 h-0 border-l-[7px] border-l-transparent border-r-[7px] border-r-transparent border-t-[10px] border-t-ink-900">
            <div className="absolute -top-[10px] -left-[5px] w-0 h-0 border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent border-t-[7.5px] border-t-paper-card" />
          </div>
        )}
        {tailDirection === 'bottom-right' && !isThought && (
          <div className="absolute -bottom-2.5 right-4 w-0 h-0 border-l-[7px] border-l-transparent border-r-[7px] border-r-transparent border-t-[10px] border-t-ink-900">
            <div className="absolute -top-[10px] -left-[5px] w-0 h-0 border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent border-t-[7.5px] border-t-paper-card" />
          </div>
        )}
      </div>
    </div>
  );
};


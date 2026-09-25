import React from 'react';
import { motion } from 'framer-motion';

interface MangaPanelProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'paper' | 'card' | 'halftone' | 'dark';
  borderWidth?: 'normal' | 'thick' | 'heavy' | 'none';
  shadow?: 'none' | 'sm' | 'normal' | 'lg' | 'vermilion';
  cutCorner?: boolean;
  registrationMarks?: boolean;
  onClick?: () => void;
  interactive?: boolean;
  role?: string;
  tabIndex?: number;
  id?: string;
}

export const MangaPanel: React.FC<MangaPanelProps> = ({
  children,
  className = '',
  variant = 'card',
  borderWidth = 'normal',
  shadow = 'normal',
  cutCorner = false,
  registrationMarks = false,
  onClick,
  interactive = false,
  role,
  tabIndex,
  id,
}) => {
  const bgStyles = {
    paper: 'bg-paper',
    card: 'bg-paper-card',
    halftone: 'bg-paper-card manga-halftone-light',
    dark: 'bg-ink-900 text-paper',
  }[variant];

  const borderStyles = {
    none: '',
    normal: 'ink-border',
    thick: 'ink-border-thick',
    heavy: 'ink-border-heavy',
  }[borderWidth];

  const shadowStyles = {
    none: '',
    sm: 'shadow-ink-sm',
    normal: 'shadow-ink',
    lg: 'shadow-ink-lg',
    vermilion: 'shadow-ink-vermilion',
  }[shadow];

  const cutStyles = cutCorner ? 'manga-cut-tr' : '';

  const interactiveClasses = interactive
    ? 'cursor-pointer hover:border-ink-900 hover:shadow-ink-lg active:shadow-ink-sm focus:outline-none focus:ring-2 focus:ring-vermilion focus:ring-offset-2'
    : '';

  // Subtle restrained tilt (-0.3deg to +0.3deg based on id)
  const hoverRotate = id ? (id.charCodeAt(0) % 2 === 0 ? 0.3 : -0.3) : 0.2;

  return (
    <motion.div
      id={id}
      initial={{ opacity: 0, y: 16, scale: 0.99 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      whileHover={
        interactive
          ? {
              y: -4,
              rotate: hoverRotate,
              transition: { duration: 0.2, ease: 'easeOut' },
            }
          : undefined
      }
      data-interactive={interactive ? 'true' : undefined}
      data-cursor-panel="true"
      className={`relative ${bgStyles} ${borderStyles} ${shadowStyles} ${cutStyles} ${interactiveClasses} ${className}`}
      onClick={onClick}
      role={role || (interactive ? 'button' : undefined)}
      tabIndex={tabIndex ?? (interactive ? 0 : undefined)}
      onKeyDown={(e) => {
        if (interactive && onClick && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          onClick();
        }
      }}
    >
      {/* Registration Marks in corners */}
      {registrationMarks && (
        <>
          <span
            className="absolute top-1 left-1.5 font-mono text-[9px] text-muted/30 select-none pointer-events-none"
            aria-hidden="true"
          >
            +
          </span>
          <span
            className="absolute top-1 right-1.5 font-mono text-[9px] text-muted/30 select-none pointer-events-none"
            aria-hidden="true"
          >
            +
          </span>
          <span
            className="absolute bottom-1 left-1.5 font-mono text-[9px] text-muted/30 select-none pointer-events-none"
            aria-hidden="true"
          >
            +
          </span>
          <span
            className="absolute bottom-1 right-1.5 font-mono text-[9px] text-muted/30 select-none pointer-events-none"
            aria-hidden="true"
          >
            +
          </span>
        </>
      )}

      {children}
    </motion.div>
  );
};

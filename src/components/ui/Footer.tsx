import React from 'react';
import { portfolioData } from '../../data/portfolio';
import { Sparkles } from 'lucide-react';

export const Footer: React.FC = () => {
  const { personal } = portfolioData;

  return (
    <footer className="border-t-4 border-ink-900 bg-paper-card py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Left: Branding & Colophon */}
        <div className="text-center md:text-left space-y-1">
          <div className="flex items-center justify-center md:justify-start gap-2 font-display text-2xl font-black text-ink-900 uppercase">
            <span>{personal.name}</span>
            <span className="text-vermilion">//</span>
            <span>{personal.volumeNumber}</span>
          </div>
          <p className="font-mono text-xs text-muted">
            MANGA × DEVELOPER PORTFOLIO × PERSONAL STORY
          </p>
          <p className="font-sans text-[11px] text-ink-700">
            VIT Bhopal University · B.Tech Computer Science (2023–2027)
          </p>
        </div>

        {/* Center: Template & Architecture Notice */}
        <div className="text-center font-mono text-[11px] text-muted space-y-1 max-w-sm">
          <div className="flex items-center justify-center gap-1 text-ink-900 font-bold uppercase">
            <Sparkles className="w-3.5 h-3.5 text-vermilion" />
            <span>COMMERCIAL TEMPLATE ARCHITECTURE</span>
          </div>
          <p>
            Pure TypeScript & Tailwind CSS data separation. Built ready for customization and Gumroad distribution.
          </p>
        </div>

        {/* Right: Quick Links & Year */}
        <div className="text-center md:text-right space-y-2">
          <div className="flex items-center justify-center md:justify-end gap-3 text-xs font-mono font-bold">
            <a
              href="https://github.com/kani2304"
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink-900 hover:text-vermilion transition-colors"
            >
              GITHUB
            </a>
            <span>·</span>
            <a
              href="https://www.linkedin.com/in/kanishk-giri-5b601128b/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink-900 hover:text-vermilion transition-colors"
            >
              LINKEDIN
            </a>
            <span>·</span>
            <a
              href="mailto:kanishk4020@gmail.com"
              className="text-ink-900 hover:text-vermilion transition-colors"
            >
              EMAIL
            </a>
          </div>
          <p className="font-mono text-[10px] text-muted uppercase">
            © {personal.year} KANISHK GIRI. ALL RIGHTS RESERVED.
          </p>
        </div>
      </div>
    </footer>
  );
};

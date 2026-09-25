import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, Volume2, VolumeX, ChevronDown, FileText } from 'lucide-react';
import { GithubIcon } from './Icons';
import { useSoundEffects } from '../../hooks/useSoundEffects';
import { triggerPageSweep } from '../manga/PageSweepTransition';

interface NavItem {
  id: string;
  number: string;
  label: string;
  kanji: string;
}

const primaryNavItems: NavItem[] = [
  { id: 'origin', number: '01', label: 'ORIGIN', kanji: '起源' },
  { id: 'quests', number: '02', label: 'QUESTS', kanji: '探求' },
  { id: 'field-experience', number: '03', label: 'FIELD EXP', kanji: '実戦' },
  { id: 'arsenal', number: '04', label: 'ARSENAL', kanji: '兵器庫' },
  { id: 'battles', number: '05', label: 'BATTLES', kanji: '決戦' },
  { id: 'victories', number: '06', label: 'VICTORIES', kanji: '勝利' },
];

const secondaryNavItems: NavItem[] = [
  { id: 'archive', number: '07', label: 'ARCHIVE', kanji: '記録' },
  { id: 'profile', number: '08', label: 'PROFILE', kanji: '人物' },
  { id: 'final-panel', number: '09', label: 'FINAL PANEL', kanji: '終章' },
];

const allNavItems = [...primaryNavItems, ...secondaryNavItems];

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [moreMenuOpen, setMoreMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('cover');
  const [isScrolled, setIsScrolled] = useState(false);
  const { isMuted, toggleSound, playClick, playPageTurn } = useSoundEffects();
  const moreRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);

      const sections = ['cover', ...allNavItems.map((item) => item.id)];
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200 && rect.bottom >= 200) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
        setMoreMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleNavClick = (id: string) => {
    triggerPageSweep();
    playPageTurn();
    setMobileMenuOpen(false);
    setMoreMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const isSecondaryActive = secondaryNavItems.some((item) => item.id === activeSection);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-paper/95 backdrop-blur-md border-b-2 border-ink-900 shadow-ink-sm py-2'
            : 'bg-transparent py-3.5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
          {/* Manga Brand Logo */}
          <button
            onClick={() => handleNavClick('cover')}
            className="flex items-center gap-2 text-left group focus:outline-none cursor-pointer"
            aria-label="Scroll to Manga Volume Cover"
          >
            <div className="bg-ink-900 text-paper px-2 py-0.5 font-mono text-xs font-black tracking-widest uppercase border border-ink-900 group-hover:bg-vermilion transition-colors">
              VOL.01
            </div>
            <div>
              <span className="font-display text-xl sm:text-2xl font-black text-ink-900 tracking-wider uppercase block leading-none">
                KANISHK GIRI
              </span>
              <span className="font-mono text-[9px] text-muted tracking-widest block uppercase">
                THE BUILDER // DEV ARC
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-1.5" aria-label="Manga Chapters">
            {primaryNavItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  data-cursor="link"
                  className={`relative group px-2.5 py-1 text-xs font-mono tracking-wider uppercase transition-all duration-150 active:scale-[0.98] flex items-center gap-1 border cursor-pointer ${
                    isActive
                      ? 'bg-ink-900 text-paper border-ink-900 font-bold shadow-ink-sm'
                      : 'bg-transparent text-ink-700 hover:text-ink-900 border-transparent hover:border-ink-900/40'
                  }`}
                >
                  <span className={isActive ? 'text-vermilion font-bold' : 'text-muted'}>{item.number}</span>
                  <span>{item.label}</span>
                  {!isActive && (
                    <span className="absolute bottom-0 left-2 right-2 h-[1.5px] bg-ink-900 scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left pointer-events-none" />
                  )}
                </button>
              );
            })}

            {/* MORE Dropdown for Secondary Chapters */}
            <div className="relative" ref={moreRef}>
              <button
                onClick={() => {
                  playClick();
                  setMoreMenuOpen(!moreMenuOpen);
                }}
                data-cursor="link"
                className={`px-2.5 py-1 text-xs font-mono tracking-wider uppercase transition-all duration-150 active:scale-[0.98] flex items-center gap-1 border cursor-pointer ${
                  isSecondaryActive
                    ? 'bg-ink-900 text-paper border-ink-900 font-bold shadow-ink-sm'
                    : 'bg-transparent text-ink-700 hover:text-ink-900 border-transparent hover:border-ink-900/40'
                }`}
                aria-expanded={moreMenuOpen}
                aria-haspopup="true"
              >
                <span>MORE</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${moreMenuOpen ? 'rotate-180' : ''}`} />
              </button>

              {moreMenuOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-paper-card border-2 border-ink-900 shadow-ink-lg py-1.5 z-50">
                  {secondaryNavItems.map((item) => {
                    const isActive = activeSection === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => handleNavClick(item.id)}
                        className={`w-full px-3 py-2 text-left text-xs font-mono tracking-wider uppercase flex items-center justify-between cursor-pointer ${
                          isActive
                            ? 'bg-ink-900 text-paper font-bold'
                            : 'text-ink-800 hover:bg-paper-panel'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <span className={isActive ? 'text-vermilion font-bold' : 'text-muted'}>
                            {item.number}
                          </span>
                          <span>{item.label}</span>
                        </div>
                        <span className="font-jp text-[10px] opacity-70">{item.kanji}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </nav>

          {/* Right Action Icons & Resume Button */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            {/* Prominent Resume Button */}
            <a
              href="/assets/kanishk-resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              download="Kanishk_Giri_Resume.pdf"
              className="px-2.5 sm:px-3 py-1.5 border-2 border-ink-900 bg-paper text-ink-900 hover:bg-vermilion hover:text-paper hover:border-vermilion hover:-translate-y-0.5 active:translate-y-0 active:scale-95 font-mono text-xs uppercase font-bold tracking-wider transition-all shadow-ink-sm flex items-center gap-1.5 cursor-pointer"
              title="Download Kanishk Giri Resume (PDF)"
            >
              <FileText className="w-3.5 h-3.5 text-vermilion group-hover:text-paper" />
              <span className="hidden sm:inline">RESUME</span>
              <span className="text-[10px]">↗</span>
            </a>

            {/* Audio SFX Toggle */}
            <button
              onClick={toggleSound}
              className={`p-2 border-2 border-ink-900 text-xs font-mono flex items-center gap-1.5 hover:-translate-y-0.5 active:translate-y-0 active:scale-95 transition-all shadow-ink-sm cursor-pointer ${
                !isMuted
                  ? 'bg-vermilion text-paper font-bold'
                  : 'bg-paper text-ink-900 hover:bg-paper-dark'
              }`}
              title={isMuted ? 'Turn Sound ON' : 'Turn Sound OFF'}
              aria-label={isMuted ? 'Sound is muted, click to unmute' : 'Sound is active, click to mute'}
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              <span className="hidden xl:inline text-[10px] tracking-widest">
                {isMuted ? 'SFX: OFF' : 'SFX: ON'}
              </span>
            </button>

            {/* GitHub Quick Link */}
            <a
              href="https://github.com/kani2304"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 border-2 border-ink-900 bg-paper hover:bg-ink-900 hover:text-paper hover:-translate-y-0.5 active:translate-y-0 active:scale-95 transition-all shadow-ink-sm hidden sm:flex items-center cursor-pointer"
              aria-label="Kanishk's GitHub Profile"
              onClick={playClick}
            >
              <GithubIcon className="w-4 h-4" />
            </a>

            {/* Mobile Menu Hamburger */}
            <button
              onClick={() => {
                playClick();
                setMobileMenuOpen(!mobileMenuOpen);
              }}
              className="lg:hidden p-2 border-2 border-ink-900 bg-paper text-ink-900 shadow-ink-sm hover:bg-ink-900 hover:text-paper transition-colors cursor-pointer"
              aria-label="Toggle navigation drawer"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden bg-ink-950/70 backdrop-blur-sm"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="absolute top-0 right-0 bottom-0 w-80 max-w-[85vw] bg-paper-card border-l-4 border-ink-900 shadow-ink-xl p-6 flex flex-col justify-between overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              {/* Drawer Header */}
              <div className="flex items-center justify-between border-b-2 border-ink-900 pb-4 mb-6">
                <div>
                  <span className="font-mono text-xs text-vermilion font-bold tracking-widest uppercase block">
                    TABLE OF CONTENTS
                  </span>
                  <h3 className="font-display text-2xl font-black text-ink-900 uppercase">
                    CHAPTER INDEX
                  </h3>
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1.5 border-2 border-ink-900 bg-paper hover:bg-ink-900 hover:text-paper cursor-pointer"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Chapter Links */}
              <nav className="space-y-2">
                {allNavItems.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleNavClick(item.id)}
                      className={`w-full flex items-center justify-between p-3 border-2 text-left font-mono text-xs uppercase tracking-wider transition-all cursor-pointer ${
                        isActive
                          ? 'bg-ink-900 text-paper border-ink-900 font-bold shadow-ink-sm'
                          : 'bg-paper text-ink-900 border-ink-900/30 hover:border-ink-900 hover:bg-paper-dark'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="text-vermilion font-bold">[{item.number}]</span>
                        <span>{item.label}</span>
                      </div>
                      <span className="font-jp text-[11px] opacity-70">{item.kanji}</span>
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Drawer Footer with Resume and GitHub */}
            <div className="pt-6 border-t-2 border-ink-900 mt-6 space-y-3">
              <a
                href="/assets/kanishk-resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                download="Kanishk_Giri_Resume.pdf"
                className="w-full flex items-center justify-center gap-2 py-2.5 bg-paper text-vermilion border-2 border-vermilion font-mono text-xs uppercase font-bold tracking-wider hover:bg-vermilion hover:text-paper transition-colors shadow-ink-sm"
              >
                <FileText className="w-4 h-4" />
                <span>DOWNLOAD RESUME (PDF) ↗</span>
              </a>

              <a
                href="https://github.com/kani2304"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-2.5 bg-ink-900 text-paper font-mono text-xs uppercase font-bold tracking-wider hover:bg-vermilion transition-colors"
              >
                <GithubIcon className="w-4 h-4" />
                <span>GITHUB ARCHIVE →</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

import React, { useRef, useState, useEffect } from 'react';
import { JapaneseStamp } from './JapaneseStamp';

interface PhysicalMangaVolumeProps {
  className?: string;
}

export const PhysicalMangaVolume: React.FC<PhysicalMangaVolumeProps> = ({ className = '' }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState({ rotX: 0, rotY: 0, glareX: 50, glareY: 50 });
  const [isHovered, setIsHovered] = useState(false);
  const [isTouch, setIsTouch] = useState(true);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const touchDevice =
      window.matchMedia('(pointer: coarse)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setIsTouch(touchDevice);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isTouch || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const normX = (x / rect.width - 0.5) * 2; // -1 to 1
    const normY = (y / rect.height - 0.5) * 2; // -1 to 1

    // Restrained physical tilt: max X: ±5deg, max Y: ±7deg
    const rotX = -normY * 6;
    const rotY = normX * 8;

    const glareX = Math.round((x / rect.width) * 100);
    const glareY = Math.round((y / rect.height) * 100);

    setTilt({ rotX, rotY, glareX, glareY });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ rotX: 0, rotY: 0, glareX: 50, glareY: 50 });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`relative select-none flex items-center justify-center p-6 ${className}`}
      style={{ perspective: '1100px' }}
      aria-label="3D Physical Manga Volume 01: Kanishk Giri"
    >
      {/* 3D Book Container */}
      <div
        className="relative transition-transform duration-200 ease-out"
        style={{
          width: '230px',
          height: '330px',
          transformStyle: 'preserve-3d',
          transform: isTouch
            ? 'rotateY(-4deg) rotateX(2deg)'
            : `rotateY(${tilt.rotY - 6}deg) rotateX(${tilt.rotX + 4}deg) ${
                isHovered ? 'translateZ(12px)' : 'translateZ(0px)'
              }`,
        }}
      >
        {/* Soft realistic cast shadow on the plane behind */}
        <div
          className="absolute -bottom-8 left-4 right-4 h-8 bg-ink-950/20 rounded-full blur-md transition-all duration-200 pointer-events-none"
          style={{
            transform: `translateX(${-tilt.rotY * 2}px) scale(${isHovered ? 1.05 : 0.95})`,
          }}
        />

        {/* 1. FRONT COVER */}
        <div
          className="absolute inset-0 bg-paper-card ink-border-thick shadow-ink-lg flex flex-col justify-between p-4 overflow-hidden"
          style={{
            transform: 'translateZ(16px)',
            transformStyle: 'preserve-3d',
          }}
        >
          {/* Subtle Halftone & Paper Texture */}
          <div className="absolute inset-0 manga-halftone-light opacity-30 pointer-events-none" />

          {/* Dynamic Light Sheen / Reflection */}
          {!isTouch && (
            <div
              className="absolute inset-0 pointer-events-none transition-opacity duration-200"
              style={{
                background: `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(255,255,255,0.3) 0%, transparent 65%)`,
                opacity: isHovered ? 0.7 : 0.2,
              }}
            />
          )}

          {/* Top Manga Header Band */}
          <div className="relative z-10 border-b border-ink-900 pb-2">
            <div className="flex items-center justify-between">
              <span className="bg-ink-900 text-paper font-mono text-[10px] font-black px-2 py-0.5 tracking-widest uppercase">
                VOL. 01
              </span>
              <span className="font-jp text-[11px] font-bold text-ink-700">
                巻之一 // 少年工学
              </span>
            </div>
            <div className="flex items-center justify-between text-[9px] font-mono text-muted mt-1">
              <span>SERIALIZED EDITION</span>
              <span className="text-vermilion font-bold">2026</span>
            </div>
          </div>

          {/* Center Graphic & Typography */}
          <div className="relative z-10 my-auto text-center space-y-2 py-2">
            {/* Developer Portrait in Manga Circle */}
            <div className="w-20 h-20 mx-auto rounded-full border-2 border-ink-900 p-1 bg-paper shadow-ink-sm overflow-hidden">
              <img
                src="/assets/kanishk.jpg"
                alt="Kanishk Giri Manga Portrait"
                className="w-full h-full object-cover rounded-full grayscale contrast-125"
              />
            </div>

            <div>
              <span className="font-jp text-xs font-bold text-ink-500 tracking-widest block">
                カニシュク・ギリ
              </span>
              <h4 className="font-display text-3xl font-black uppercase text-ink-900 tracking-tight leading-none">
                KANISHK GIRI
              </h4>
              <p className="font-mono text-[10px] font-bold text-vermilion tracking-widest uppercase mt-0.5">
                THE BUILDER // FULL STACK & AI
              </p>
            </div>
          </div>

          {/* Bottom Barcode & Author Stamp */}
          <div className="relative z-10 border-t border-ink-900 pt-2 flex items-end justify-between">
            <div>
              <div className="flex gap-[2px] h-6 items-end opacity-75" aria-hidden="true">
                {[3, 2, 5, 2, 6, 2, 4, 7, 2, 5, 3, 6, 4, 2].map((h, i) => (
                  <span
                    key={i}
                    className="bg-ink-900 w-[1.5px]"
                    style={{ height: `${h * 3}px` }}
                  />
                ))}
              </div>
              <span className="font-mono text-[8px] text-muted tracking-wider block mt-0.5">
                ISBN 978-KG-DEV
              </span>
            </div>

            <JapaneseStamp kanji="開発" subtext="AUTHENTIC" size="sm" />
          </div>
        </div>

        {/* 2. BOOK SPINE (Left side, extruded 32px) */}
        <div
          className="absolute top-0 bottom-0 left-0 bg-ink-900 text-paper border-t-2 border-b-2 border-l-2 border-ink-900 flex flex-col justify-between py-4 px-1"
          style={{
            width: '32px',
            transform: 'translateX(-16px) rotateY(-90deg)',
            transformOrigin: 'right center',
          }}
        >
          <span className="font-mono text-[9px] font-bold text-vermilion text-center">
            01
          </span>
          <div className="flex-1 flex items-center justify-center">
            <span
              className="font-mono text-[10px] uppercase font-bold tracking-widest text-paper/90 whitespace-nowrap block"
              style={{
                writingMode: 'vertical-rl',
                textOrientation: 'mixed',
              }}
            >
              KANISHK GIRI · THE BUILDER
            </span>
          </div>
          <span className="font-jp text-[9px] text-paper/60 text-center">
            巻
          </span>
        </div>

        {/* 3. PAGE EDGES (Right side, extruded page stack lines) */}
        <div
          className="absolute top-0 bottom-0 right-0 border-t border-b border-r border-ink-900/40"
          style={{
            width: '32px',
            transform: 'translateX(16px) rotateY(90deg)',
            transformOrigin: 'left center',
            background:
              'repeating-linear-gradient(90deg, #F5F1E8 0px, #EBE5D8 1px, #FAF7F0 2px)',
          }}
        />

        {/* 4. PAGE EDGES (Top side) */}
        <div
          className="absolute top-0 left-0 right-0 border-l border-r border-ink-900/40"
          style={{
            height: '32px',
            transform: 'translateY(-16px) rotateX(90deg)',
            transformOrigin: 'center bottom',
            background:
              'repeating-linear-gradient(0deg, #F5F1E8 0px, #EBE5D8 1px, #FAF7F0 2px)',
          }}
        />

        {/* 5. PAGE EDGES (Bottom side) */}
        <div
          className="absolute bottom-0 left-0 right-0 border-l border-r border-ink-900/40"
          style={{
            height: '32px',
            transform: 'translateY(16px) rotateX(-90deg)',
            transformOrigin: 'center top',
            background:
              'repeating-linear-gradient(0deg, #F5F1E8 0px, #EBE5D8 1px, #FAF7F0 2px)',
          }}
        />

        {/* 6. BACK COVER */}
        <div
          className="absolute inset-0 bg-paper-card ink-border-thick shadow-ink flex flex-col justify-between p-4"
          style={{
            transform: 'translateZ(-16px) rotateY(180deg)',
          }}
        >
          <div className="font-mono text-[9px] text-muted uppercase">
            // TANKŌBON VOL. 01 BACK COVER
          </div>
          <p className="font-editorial text-xs italic text-ink-800 leading-relaxed text-center">
            "I build what I can imagine."
          </p>
          <div className="font-mono text-[9px] text-muted text-center">
            OFFICIAL PORTFOLIO PUBLICATION
          </div>
        </div>
      </div>
    </div>
  );
};


import React, { useEffect, useRef, useState } from 'react';

export type CursorMode = 'default' | 'link' | 'button' | 'project' | 'image' | 'text';

interface GhostPoint {
  x: number;
  y: number;
  radius: number;
  alpha: number;
}

interface ClickSpoke {
  angle: number;
  length: number;
  width: number;
}

interface ClickDroplet {
  dist: number;
  angle: number;
  r: number;
}

interface ClickBurst {
  x: number;
  y: number;
  birth: number;
  duration: number;
  spokes: ClickSpoke[];
  droplets: ClickDroplet[];
  isDark: boolean;
}

export const CustomCursor: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const cursorDomRef = useRef<HTMLDivElement | null>(null);

  const [cursorMode, setCursorMode] = useState<CursorMode>('default');
  const [isDark, setIsDark] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isMoving, setIsMoving] = useState(false);
  const [isTouch, setIsTouch] = useState(true);

  // References for 60fps/144fps smooth animation without React re-render thrashing
  const mouseRef = useRef({ x: -100, y: -100 });
  const posRef = useRef({ x: -100, y: -100 });
  const prevRef = useRef({ x: -100, y: -100 });
  const isDarkRef = useRef(false);
  const isMovingRef = useRef(false);

  // Dynamic particle & trail references
  const trailRef = useRef<GhostPoint[]>([]);
  const burstsRef = useRef<ClickBurst[]>([]);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Detect touch / fine pointer and user motion preferences
    const mediaQuery = window.matchMedia('(pointer: fine)');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    if (!mediaQuery.matches || prefersReducedMotion.matches) {
      setIsTouch(true);
      return;
    }

    setIsTouch(false);
    document.documentElement.classList.add('custom-cursor-active');

    let animationFrameId: number;

    const handleResize = () => {
      if (canvasRef.current) {
        canvasRef.current.width = window.innerWidth;
        canvasRef.current.height = window.innerHeight;
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);

    // Fast luminance & contrast inspection
    const checkIsDarkBackground = (target: HTMLElement | null): boolean => {
      let curr = target;
      while (curr && curr !== document.body && curr !== document.documentElement) {
        if (
          curr.classList.contains('bg-ink-900') ||
          curr.classList.contains('bg-vermilion') ||
          curr.classList.contains('text-paper') ||
          curr.tagName === 'FOOTER' ||
          curr.getAttribute('data-theme') === 'dark' ||
          curr.getAttribute('data-dark') === 'true'
        ) {
          return true;
        }
        const bg = window.getComputedStyle(curr).backgroundColor;
        if (bg && bg !== 'transparent' && bg !== 'rgba(0, 0, 0, 0)') {
          const match = bg.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
          if (match) {
            const r = parseInt(match[1], 10);
            const g = parseInt(match[2], 10);
            const b = parseInt(match[3], 10);
            const lum = 0.299 * r + 0.587 * g + 0.114 * b;
            return lum < 135;
          }
        }
        curr = curr.parentElement;
      }
      return false;
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;

      if (!isVisible) setIsVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) {
        setCursorMode('default');
        return;
      }

      // 0. Detect background darkness (flips to white on dark/vermilion surfaces)
      const darkState = checkIsDarkBackground(target);
      if (darkState !== isDarkRef.current) {
        isDarkRef.current = darkState;
        setIsDark(darkState);
      }

      // 1. Text Selection Mode
      if (
        target.closest('p, h1, h2, h3, h4, h5, h6, blockquote') &&
        window.getSelection()?.type === 'Range'
      ) {
        setCursorMode('text');
        return;
      }

      // 2. Project Card Hover (Panel 6) -> Manga Cartouche [ ● VIEW → ]
      if (
        target.closest('#quests .group') ||
        target.closest('[data-project-card]') ||
        target.closest('[data-cursor="project"]') ||
        target.closest('#archive .group') ||
        target.closest('[data-cursor="archive"]')
      ) {
        setCursorMode('project');
        return;
      }

      // 3. Image / Certificate Preview (Panel 7) -> 4 Corner Manga Crop Brackets
      if (
        target.closest('img, picture, [data-cursor="image"], [data-cursor="certificate"], [data-certificate]') ||
        target.closest('#victories img')
      ) {
        setCursorMode('image');
        return;
      }

      // 4. Buttons, CTA, Inputs (Panel 5) -> Impact Ring + 6 Radiating Ticks
      if (
        target.closest('button:not(nav button), [role="button"]:not(#quests *), [data-cursor="button"], [data-cursor="cta"]') ||
        target.closest('input[type="submit"], input[type="button"]')
      ) {
        setCursorMode('button');
        return;
      }

      // 5. Navigation Links & Text Links (Panel 4) -> Hand-Drawn Orbit + Plus Mark
      if (
        target.closest('nav a, nav button, header a, header button, [data-cursor="link"]') ||
        target.closest('a:not([role="button"]):not([data-cursor="cta"]):not([data-cursor="project"])')
      ) {
        setCursorMode('link');
        return;
      }

      setCursorMode('default');
    };

    // On Click: Radial Manga Impact Burst (Panel 8)
    const handleMouseDown = (e: MouseEvent) => {
      const now = performance.now();
      const numSpokes = 10;
      const spokes: ClickSpoke[] = [];

      for (let i = 0; i < numSpokes; i++) {
        const baseAngle = (i / numSpokes) * Math.PI * 2;
        const jitter = (Math.random() - 0.5) * 0.3;
        spokes.push({
          angle: baseAngle + jitter,
          length: 12 + Math.random() * 10,
          width: 1.4 + Math.random() * 0.6,
        });
      }

      const droplets: ClickDroplet[] = [
        { dist: 13 + Math.random() * 4, angle: Math.random() * Math.PI * 2, r: 0.9 },
        { dist: 15 + Math.random() * 5, angle: Math.random() * Math.PI * 2, r: 0.8 },
        { dist: 17 + Math.random() * 5, angle: Math.random() * Math.PI * 2, r: 0.7 },
      ];

      burstsRef.current.push({
        x: e.clientX,
        y: e.clientY,
        birth: now,
        duration: 220,
        spokes,
        droplets,
        isDark: isDarkRef.current,
      });

      if (burstsRef.current.length > 5) {
        burstsRef.current.shift();
      }
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
      trailRef.current = [];
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    // Smooth High-Performance Animation Render Loop
    const render = () => {
      const now = performance.now();

      // Smooth responsive spring interpolation (k = 0.52: swift, direct, physical)
      const k = 0.52;
      posRef.current.x += (mouseRef.current.x - posRef.current.x) * k;
      posRef.current.y += (mouseRef.current.y - posRef.current.y) * k;

      const vx = posRef.current.x - prevRef.current.x;
      const vy = posRef.current.y - prevRef.current.y;
      const speed = Math.hypot(vx, vy);
      const angle = Math.atan2(vy, vx);

      // Track moving vs stationary state
      const moving = speed > 0.85;
      if (moving !== isMovingRef.current) {
        isMovingRef.current = moving;
        setIsMoving(moving);
      }

      // Panel 3 & 9: Trailing Ghost Dots during swift movement
      if (speed > 2.2) {
        trailRef.current.unshift({
          x: posRef.current.x,
          y: posRef.current.y,
          radius: 3.5,
          alpha: 0.55,
        });
      }

      if (trailRef.current.length > 4) {
        trailRef.current.pop();
      }

      prevRef.current.x = posRef.current.x;
      prevRef.current.y = posRef.current.y;

      // Canvas Rendering: Curved Speed Wisps (Panel 2), Ghost Dots (Panel 3), Click Bursts (Panel 8)
      const canvas = canvasRef.current;
      const ctx = canvas ? canvas.getContext('2d') : null;

      if (ctx && canvas) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        const currentRgb = isDarkRef.current ? '255, 255, 255' : '17, 17, 17';

        // 1. Ghost Trail Dots (decaying smoothly behind cursor)
        if (trailRef.current.length > 0) {
          for (let i = trailRef.current.length - 1; i >= 0; i--) {
            const pt = trailRef.current[i];
            pt.alpha *= 0.82;
            pt.radius *= 0.94;

            if (pt.alpha > 0.03 && pt.radius > 0.4) {
              ctx.beginPath();
              ctx.arc(pt.x, pt.y, pt.radius, 0, Math.PI * 2);
              ctx.fillStyle = `rgba(${currentRgb}, ${pt.alpha})`;
              ctx.fill();
            } else {
              trailRef.current.splice(i, 1);
            }
          }
        }

        // 2. Panel 2 & 9: Trailing Curved Speed Wisps (dynamic manga speed-lines)
        if (speed > 1.2) {
          const backAngle = angle + Math.PI;
          const wispAlpha = Math.min(0.7, (speed - 1.2) * 0.15);
          const len1 = Math.min(26, Math.max(12, speed * 2.4));

          ctx.strokeStyle = `rgba(${currentRgb}, ${wispAlpha})`;
          ctx.lineCap = 'round';

          // Wisp 1: Longer curved speed stroke
          const s1x = posRef.current.x + Math.cos(backAngle - 0.22) * 3.8;
          const s1y = posRef.current.y + Math.sin(backAngle - 0.22) * 3.8;
          const cp1x = s1x + Math.cos(backAngle - 0.42) * (len1 * 0.55);
          const cp1y = s1y + Math.sin(backAngle - 0.42) * (len1 * 0.55);
          const e1x = s1x + Math.cos(backAngle - 0.12) * len1;
          const e1y = s1y + Math.sin(backAngle - 0.12) * len1;

          ctx.beginPath();
          ctx.moveTo(s1x, s1y);
          ctx.quadraticCurveTo(cp1x, cp1y, e1x, e1y);
          ctx.lineWidth = 1.3;
          ctx.stroke();

          // Wisp 2: Shorter parallel/flaring curved speed stroke
          const len2 = len1 * 0.65;
          const s2x = posRef.current.x + Math.cos(backAngle + 0.28) * 3.8;
          const s2y = posRef.current.y + Math.sin(backAngle + 0.28) * 3.8;
          const cp2x = s2x + Math.cos(backAngle + 0.52) * (len2 * 0.5);
          const cp2y = s2y + Math.sin(backAngle + 0.52) * (len2 * 0.5);
          const e2x = s2x + Math.cos(backAngle + 0.2) * len2;
          const e2y = s2y + Math.sin(backAngle + 0.2) * len2;

          ctx.beginPath();
          ctx.moveTo(s2x, s2y);
          ctx.quadraticCurveTo(cp2x, cp2y, e2x, e2y);
          ctx.lineWidth = 1.0;
          ctx.stroke();

          // Detached trailing ink droplet
          const dropDist = len1 * 1.15;
          const dX = posRef.current.x + Math.cos(backAngle - 0.35) * dropDist;
          const dY = posRef.current.y + Math.sin(backAngle - 0.35) * dropDist;
          ctx.beginPath();
          ctx.arc(dX, dY, 0.8, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${currentRgb}, ${wispAlpha * 0.85})`;
          ctx.fill();
        }

        // 3. Panel 8: Radial Manga Click Impact Burst (decaying over 220ms)
        for (let i = burstsRef.current.length - 1; i >= 0; i--) {
          const burst = burstsRef.current[i];
          const age = now - burst.birth;
          if (age >= burst.duration) {
            burstsRef.current.splice(i, 1);
            continue;
          }

          const progress = age / burst.duration;
          const easeOut = 1 - Math.pow(1 - progress, 2);
          const alpha = (1 - progress) * 0.95;
          const burstRgb = burst.isDark ? '255, 255, 255' : '17, 17, 17';

          ctx.strokeStyle = `rgba(${burstRgb}, ${alpha})`;
          ctx.fillStyle = `rgba(${burstRgb}, ${alpha})`;
          ctx.lineCap = 'round';

          const startRadius = 3.5 + easeOut * 4;

          // Radiating tapered impact spokes
          for (const spoke of burst.spokes) {
            const endRadius = startRadius + spoke.length * (1 - progress * 0.25);
            const x1 = burst.x + Math.cos(spoke.angle) * startRadius;
            const y1 = burst.y + Math.sin(spoke.angle) * startRadius;
            const x2 = burst.x + Math.cos(spoke.angle) * endRadius;
            const y2 = burst.y + Math.sin(spoke.angle) * endRadius;

            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.lineTo(x2, y2);
            ctx.lineWidth = spoke.width * (1 - progress * 0.4);
            ctx.stroke();
          }

          // Scattered ink droplets
          for (const drop of burst.droplets) {
            const dDist = startRadius + drop.dist * easeOut;
            const dx = burst.x + Math.cos(drop.angle) * dDist;
            const dy = burst.y + Math.sin(drop.angle) * dDist;
            ctx.beginPath();
            ctx.arc(dx, dy, Math.max(0.3, drop.r * (1 - progress * 0.5)), 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      // Update Cursor DOM container position directly
      if (cursorDomRef.current) {
        cursorDomRef.current.style.transform = `translate3d(${posRef.current.x}px, ${posRef.current.y}px, 0)`;
      }

      animationFrameId = requestAnimationFrame(render);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);
    animationFrameId = requestAnimationFrame(render);

    return () => {
      document.documentElement.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [isVisible]);

  if (isTouch) return null;

  const currentColor = isDark ? '#FFFFFF' : '#111111';

  return (
    <div
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden select-none"
      aria-hidden="true"
      style={{ opacity: isVisible ? 1 : 0, transition: 'opacity 0.15s ease-out' }}
    >
      {/* 1. Underlying Canvas for Dynamic Wisps, Ghost Trails & Click Explosions */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0"
        style={{ width: '100%', height: '100%' }}
      />

      {/* 2. Vector Manga Cursor Container */}
      <div
        ref={cursorDomRef}
        className="pointer-events-none fixed top-0 left-0 will-change-transform"
      >
        {/* TEXT SELECTION MODE: Manga Inking Rule */}
        {cursorMode === 'text' ? (
          <div className="-translate-x-1/2 -translate-y-1/2 flex flex-col items-center pointer-events-none">
            <div className="w-2.5 h-[1.5px]" style={{ backgroundColor: currentColor }} />
            <div className="w-[1.5px] h-4" style={{ backgroundColor: currentColor }} />
            <div className="w-2.5 h-[1.5px]" style={{ backgroundColor: currentColor }} />
          </div>
        ) : cursorMode === 'project' ? (
          /* PANEL 6: PROJECT CARD HOVER -> Manga Cartouche Box [ ● VIEW → ] */
          <div className="relative -translate-x-3 -translate-y-1/2 pointer-events-none select-none">
            {/* Speed flicks at bottom-left corner of the cartouche */}
            <svg className="absolute -left-3 -bottom-2 w-4 h-4 overflow-visible pointer-events-none">
              <line x1="12" y1="2" x2="3" y2="10" stroke={currentColor} strokeWidth="1.3" strokeLinecap="round" />
              <line x1="8" y1="1" x2="1" y2="7" stroke={currentColor} strokeWidth="1.0" strokeLinecap="round" />
            </svg>

            {/* Main Cartouche Box */}
            <div
              className={`relative px-2.5 py-1 flex items-center gap-2 border shadow-ink-sm ${
                isDark ? 'bg-ink-900 border-paper text-paper' : 'bg-paper border-ink-900 text-ink-900'
              }`}
            >
              {/* Bottom & Right double ink lines */}
              <div
                className="absolute -bottom-[2px] left-1 right-0 h-[1px] opacity-75"
                style={{ backgroundColor: currentColor }}
              />
              <div
                className="absolute -right-[2px] top-1 bottom-0 w-[1px] opacity-75"
                style={{ backgroundColor: currentColor }}
              />

              {/* Left Dot */}
              <span
                className="w-2 h-2 rounded-full flex-shrink-0"
                style={{ backgroundColor: currentColor }}
              />

              {/* Label */}
              <span className="font-mono text-[10px] font-black tracking-widest uppercase whitespace-nowrap">
                VIEW →
              </span>
            </div>
          </div>
        ) : (
          /* PANEL 1, 4, 5, 7: SVG CURSOR STATES */
          <div className="-translate-x-1/2 -translate-y-1/2 relative flex items-center justify-center pointer-events-none select-none">
            <svg
              width="64"
              height="64"
              viewBox="-32 -32 64 64"
              className="overflow-visible pointer-events-none"
            >
              {/* PANEL 1: DEFAULT STATE (Stationary Dot + Sharp Diagonal Ink Slash) */}
              {cursorMode === 'default' && (
                <g
                  className="transition-opacity duration-150"
                  style={{ opacity: isMoving ? 0 : 1 }}
                >
                  {/* Sharp diagonal ink slash going from top-left through to bottom-right */}
                  <path
                    d="M -3.5 -3.5 L 0 0 L 12 12 Q 13.5 13.5 11.5 10.5 L 1.5 1.5 Z"
                    fill={currentColor}
                  />
                  {/* Opposite top-left small ink flick */}
                  <line
                    x1="-1.5"
                    y1="-1.5"
                    x2="-5"
                    y2="-5"
                    stroke={currentColor}
                    strokeWidth="1.1"
                    strokeLinecap="round"
                  />
                  {/* Tiny detached speck near bottom-left */}
                  <circle cx="-3.5" cy="8" r="0.8" fill={currentColor} />
                </g>
              )}

              {/* PANEL 4: LINK MODE (Open hand-drawn ink orbit + tiny + crosshair + specks) */}
              {cursorMode === 'link' && (
                <g className="animate-in fade-in zoom-in-95 duration-150">
                  {/* Open hand-drawn brush orbit */}
                  <path
                    d="M 12 3 C 14 -5, 5 -14, -5 -13 C -13 -11, -14 -2, -12 6 C -10 13, 0 15, 8 12.5"
                    fill="none"
                    stroke={currentColor}
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                  {/* Tiny crosshair + on the right */}
                  <line x1="17" y1="-1" x2="23" y2="-1" stroke={currentColor} strokeWidth="1.2" strokeLinecap="round" />
                  <line x1="20" y1="-4" x2="20" y2="2" stroke={currentColor} strokeWidth="1.2" strokeLinecap="round" />
                  {/* Small outer ink specks */}
                  <circle cx="-12" cy="-10" r="0.9" fill={currentColor} />
                  <circle cx="-13" cy="8" r="0.8" fill={currentColor} />
                  <circle cx="6" cy="-14" r="0.8" fill={currentColor} />
                </g>
              )}

              {/* PANEL 5: BUTTON MODE (Impact ring + 6 radiating burst ticks) */}
              {cursorMode === 'button' && (
                <g className="animate-in fade-in zoom-in-95 duration-150">
                  {/* Hand-drawn bold impact ring */}
                  <circle
                    cx="0"
                    cy="0"
                    r="14.5"
                    fill="none"
                    stroke={currentColor}
                    strokeWidth="1.8"
                  />
                  {/* Subtle secondary contour */}
                  <circle
                    cx="0"
                    cy="0"
                    r="16"
                    fill="none"
                    stroke={currentColor}
                    strokeWidth="0.6"
                    strokeDasharray="3 4"
                    opacity="0.5"
                  />
                  {/* 6 Radiating burst ticks */}
                  {/* Top-right tick 1 (~30°) */}
                  <line x1="14" y1="-8" x2="20" y2="-11.5" stroke={currentColor} strokeWidth="1.4" strokeLinecap="round" />
                  {/* Top-right tick 2 (~65°) */}
                  <line x1="7" y1="-14" x2="10" y2="-20" stroke={currentColor} strokeWidth="1.4" strokeLinecap="round" />
                  {/* Top-left tick 3 (~125°) */}
                  <line x1="-9" y1="-13" x2="-13.5" y2="-19" stroke={currentColor} strokeWidth="1.4" strokeLinecap="round" />
                  {/* Top-left tick 4 (~155°) */}
                  <line x1="-14" y1="-7" x2="-20" y2="-10" stroke={currentColor} strokeWidth="1.4" strokeLinecap="round" />
                  {/* Bottom-left tick 5 (~220°) */}
                  <line x1="-12" y1="10" x2="-17.5" y2="15" stroke={currentColor} strokeWidth="1.4" strokeLinecap="round" />
                  {/* Bottom-right tick 6 (~315°) */}
                  <line x1="11" y1="11" x2="17" y2="17" stroke={currentColor} strokeWidth="1.4" strokeLinecap="round" />
                </g>
              )}

              {/* PANEL 7: IMAGE MODE (4 Manga Corner Crop Brackets ┌ ┐ └ ┘) */}
              {cursorMode === 'image' && (
                <g className="animate-in fade-in zoom-in-95 duration-150">
                  {/* Top-Left ┌ */}
                  <path d="M -15 -8 L -15 -15 L -8 -15" fill="none" stroke={currentColor} strokeWidth="1.8" strokeLinecap="square" />
                  {/* Top-Right ┐ */}
                  <path d="M 8 -15 L 15 -15 L 15 -8" fill="none" stroke={currentColor} strokeWidth="1.8" strokeLinecap="square" />
                  {/* Bottom-Left └ */}
                  <path d="M -15 8 L -15 15 L -8 15" fill="none" stroke={currentColor} strokeWidth="1.8" strokeLinecap="square" />
                  {/* Bottom-Right ┘ */}
                  <path d="M 8 15 L 15 15 L 15 8" fill="none" stroke={currentColor} strokeWidth="1.8" strokeLinecap="square" />
                </g>
              )}

              {/* CENTRAL CORE MANGA DOT (Present in default, link, button, image) */}
              <circle
                cx="0"
                cy="0"
                r={cursorMode === 'button' ? 4.2 : 3.8}
                fill={currentColor}
                className="transition-all duration-150"
              />
            </svg>
          </div>
        )}
      </div>
    </div>
  );
};

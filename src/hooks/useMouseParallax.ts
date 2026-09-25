import { useEffect, useRef } from 'react';

export function useMouseParallax(maxRotX = 3, maxRotY = 5, maxTranslate = 15) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const isTouch =
      window.matchMedia('(pointer: coarse)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (isTouch || !ref.current) return;

    const container = ref.current;
    let rafId: number;
    let targetRotX = 0;
    let targetRotY = 0;
    let targetTransX = 0;
    let targetTransY = 0;

    let currentRotX = 0;
    let currentRotY = 0;
    let currentTransX = 0;
    let currentTransY = 0;
    let isMoving = false;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const normX = Math.max(-1, Math.min(1, (e.clientX - centerX) / (rect.width / 2)));
      const normY = Math.max(-1, Math.min(1, (e.clientY - centerY) / (rect.height / 2)));

      targetRotY = normX * maxRotY;
      targetRotX = -normY * maxRotX;
      targetTransX = normX * maxTranslate;
      targetTransY = normY * maxTranslate;

      if (!isMoving) {
        isMoving = true;
        rafId = requestAnimationFrame(loop);
      }
    };

    const handleMouseLeave = () => {
      targetRotX = 0;
      targetRotY = 0;
      targetTransX = 0;
      targetTransY = 0;
    };

    const loop = () => {
      currentRotX += (targetRotX - currentRotX) * 0.1;
      currentRotY += (targetRotY - currentRotY) * 0.1;
      currentTransX += (targetTransX - currentTransX) * 0.1;
      currentTransY += (targetTransY - currentTransY) * 0.1;

      container.style.setProperty('--parallax-rx', `${currentRotX.toFixed(2)}deg`);
      container.style.setProperty('--parallax-ry', `${currentRotY.toFixed(2)}deg`);
      container.style.setProperty('--parallax-tx', `${currentTransX.toFixed(1)}px`);
      container.style.setProperty('--parallax-ty', `${currentTransY.toFixed(1)}px`);

      const diff =
        Math.abs(targetRotX - currentRotX) +
        Math.abs(targetRotY - currentRotY) +
        Math.abs(targetTransX - currentTransX) +
        Math.abs(targetTransY - currentTransY);

      if (diff > 0.05) {
        rafId = requestAnimationFrame(loop);
      } else {
        isMoving = false;
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(rafId);
    };
  }, [maxRotX, maxRotY, maxTranslate]);

  return { ref };
}

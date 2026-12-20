import { useEffect, useRef } from 'react';

/**
 * Minimal 2px burnished champagne-gold scroll progress rail anchored at the
 * top edge of the viewport, responding smoothly via scaleX() with a subtle
 * brightness boost while actively scrolling.
 */
export default function ScrollProgressBar() {
  const barRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let rafId = 0;
    let lastScrollY = window.scrollY;
    let smoothedGlow = 0;

    const update = () => {
      const bar = barRef.current;
      if (!bar) {
        rafId = 0;
        return;
      }

      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const progress = Math.max(0, Math.min(1, window.scrollY / maxScroll));
      const delta = Math.abs(window.scrollY - lastScrollY);
      lastScrollY = window.scrollY;

      const targetGlow = Math.min(1, delta / 45);
      smoothedGlow += (targetGlow - smoothedGlow) * 0.22;

      bar.style.transform = `scaleX(${progress.toFixed(4)})`;
      bar.style.opacity = (0.72 + smoothedGlow * 0.28).toFixed(2);

      if (smoothedGlow > 0.01) {
        rafId = requestAnimationFrame(update);
      } else {
        rafId = 0;
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 right-0 left-0 z-50 h-[2px] bg-white/[0.08]"
    >
      <div
        ref={barRef}
        className="h-full w-full origin-left bg-white will-change-transform"
        style={{ transform: 'scaleX(0)' }}
      />
    </div>
  );
}

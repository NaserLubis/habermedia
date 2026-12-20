import { useEffect, useRef } from 'react';

const MARQUEE_ITEMS = [
  'Pembuatan Situs Web dan Hosting',
  'Desain Poster dan Identitas Visual',
  'Video Promosi Reels dan TikTok',
  'Pengelolaan Meta Ads dan TikTok Ads',
  'Evaluasi Iklan Setiap Tiga Hari',
  'Portal Klien yang Transparan',
];

/**
 * Editorial velocity-reactive marquee ribbon.
 * Glides calmly on its own and smoothly accelerates + shifts direction
 * in response to the user's native scroll velocity — zero text skew,
 * zero dizziness, buttery compositor-only translate3d().
 */
export default function VelocityMarquee() {
  const trackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (prefersReducedMotion.matches) return;

    let rafId = 0;
    let offset = 0;
    let direction = 1;
    let lastScrollY = window.scrollY;
    let boostVelocity = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const currentY = window.scrollY;
      const deltaY = currentY - lastScrollY;
      lastScrollY = currentY;

      if (Math.abs(deltaY) > 0.2) {
        direction = deltaY > 0 ? 1 : -1;
        // Clamp boost so it feels energetic yet refined (never chaotic)
        boostVelocity = Math.max(
          -420,
          Math.min(420, boostVelocity + deltaY * 6.5)
        );
      }

      // Smooth exponential decay back to serene base drift
      boostVelocity *= Math.exp(-5.2 * dt);

      const baseSpeed = 38 * direction;
      offset += (baseSpeed + boostVelocity) * dt;

      const track = trackRef.current;
      if (track) {
        const halfWidth = track.scrollWidth / 2;
        if (halfWidth > 0) {
          if (offset >= halfWidth) offset -= halfWidth;
          if (offset < 0) offset += halfWidth;
          track.style.transform = `translate3d(-${offset.toFixed(2)}px, 0, 0)`;
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden border-y border-white/10 bg-[#0D0D0F] py-4"
    >
      <div
        ref={trackRef}
        className="flex w-max items-center will-change-transform"
      >
        {repeated.map((label, idx) => (
          <div
            key={`${label}-${idx}`}
            className="flex items-center gap-8 pr-8 whitespace-nowrap"
          >
            <span className="font-display text-sm font-semibold tracking-tight text-white/90 sm:text-base">
              {label}
            </span>
            <span className="h-1.5 w-1.5 shrink-0 bg-[#1D4ED8]" />
          </div>
        ))}
      </div>
    </div>
  );
}

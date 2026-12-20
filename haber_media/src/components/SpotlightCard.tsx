import type { MouseEvent, ReactNode } from 'react';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
}

/**
 * Tactile cursor-follow studio light sheen for dark Apple-style cards.
 * Uses CSS custom properties for zero React re-renders during pointer movement.
 */
export default function SpotlightCard({ children, className = '' }: SpotlightCardProps) {
  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
  };

  return (
    <div onMouseMove={handleMouseMove} className={`spotlight-card relative overflow-hidden ${className}`}>
      <div className="relative z-10 flex h-full flex-col justify-between">{children}</div>
    </div>
  );
}

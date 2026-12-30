import React, { useMemo } from 'react';
import { RealmId } from '../types/quiz';

interface AmbientParticlesProps {
  realm: 'portal' | RealmId;
}

const PARTICLE_COLORS: Record<'portal' | RealmId, string> = {
  portal: 'rgba(218, 185, 96, 0.55)',
  'harry-potter': 'rgba(244, 188, 76, 0.65)',
  'game-of-thrones': 'rgba(218, 110, 88, 0.5)',
  'lord-of-the-rings': 'rgba(154, 212, 178, 0.5)',
};

export const AmbientParticles: React.FC<AmbientParticlesProps> = ({ realm }) => {
  const particles = useMemo(() => {
    // Deterministic seeded-feeling layout to avoid layout shift
    return Array.from({ length: 18 }, (_, i) => {
      const left = ((i * 37 + 13) % 94) + 3;
      const top = ((i * 53 + 21) % 85) + 10;
      const size = (i % 3) + 2;
      const dur = 11 + (i % 7) * 2.1;
      const delay = -(i * 1.4);
      const dx = (i % 2 === 0 ? 1 : -1) * (12 + (i % 4) * 8);
      const opacity = 0.25 + (i % 4) * 0.1;
      return { id: i, left, top, size, dur, delay, dx, opacity };
    });
  }, []);

  const color = PARTICLE_COLORS[realm];

  return (
    <div
      className="pointer-events-none fixed inset-0 overflow-hidden z-0"
      aria-hidden="true"
    >
      {particles.map((p) => (
        <span
          key={p.id}
          className="particle-dot absolute rounded-full"
          style={
            {
              left: `${p.left}%`,
              top: `${p.top}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              backgroundColor: color,
              '--p-dur': `${p.dur}s`,
              '--p-delay': `${p.delay}s`,
              '--p-dx': `${p.dx}px`,
              '--p-opacity': `${p.opacity}`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
};

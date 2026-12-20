import React from 'react';

interface MarqueeProps {
  items?: string[];
}

export const Marquee: React.FC<MarqueeProps> = ({
  items = [
    'Next.js 15 App Router',
    'Server Actions',
    'TypeScript End-to-End',
    'Core Web Vitals 99%+',
    'Turbopack & Vite',
    'Edge Middleware',
    'Tailwind CSS v4',
    'Zero-Bundle Server Components',
    'PostgreSQL & Drizzle',
    'Partial Prerendering (PPR)'
  ]
}) => {
  return (
    <div className="relative w-full overflow-hidden border-y border-zinc-800/80 bg-zinc-950 py-3.5 select-none">
      {/* Edge gradient masks */}
      <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-20 bg-gradient-to-r from-zinc-950 to-transparent" />
      <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-20 bg-gradient-to-l from-zinc-950 to-transparent" />

      <div className="flex w-max animate-[marquee_30s_linear_infinite] hover:[animation-play-state:paused]">
        <div className="flex shrink-0 items-center gap-6 pr-6">
          {items.map((item, idx) => (
            <div key={`m1-${idx}`} className="flex items-center gap-6">
              <span className="font-mono text-xs uppercase tracking-wider text-zinc-400 hover:text-white transition-colors">
                {item}
              </span>
              <span className="text-emerald-500/70" aria-hidden="true">✦</span>
            </div>
          ))}
        </div>
        <div className="flex shrink-0 items-center gap-6 pr-6" aria-hidden="true">
          {items.map((item, idx) => (
            <div key={`m2-${idx}`} className="flex items-center gap-6">
              <span className="font-mono text-xs uppercase tracking-wider text-zinc-400 hover:text-white transition-colors">
                {item}
              </span>
              <span className="text-emerald-500/70" aria-hidden="true">✦</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

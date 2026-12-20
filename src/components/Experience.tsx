import React from 'react';
import { Briefcase, Calendar, MapPin, CheckCircle } from 'lucide-react';
import { EXPERIENCE_DATA } from '../data/portfolioData';

interface ExperienceProps {
  lang: 'id' | 'en';
}

export const Experience: React.FC<ExperienceProps> = ({ lang }) => {
  return (
    <section id="experience" className="py-20 border-b border-zinc-800/80 bg-zinc-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="text-xs font-mono text-emerald-400 font-semibold mb-2">
            04. {lang === 'id' ? 'REKAM JEJAK KARIER' : 'CAREER TRAJECTORY'}
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white [text-wrap:balance]">
            {lang === 'id' ? 'Pengalaman Profesional & Kontribusi' : 'Professional Experience & Impact'}
          </h2>
          <p className="mt-3 text-base text-zinc-400">
            {lang === 'id'
              ? 'Telah memimpin inisiatif rekayasa frontend dan full-stack di ekosistem perbankan digital, e-commerce, dan software house.'
              : 'Proven track record architecting and shipping web platforms across digital banking, e-commerce, and high-scale consumer applications.'}
          </p>
        </div>

        {/* Clean Editorial Timeline without thick left borders */}
        <div className="space-y-6">
          {EXPERIENCE_DATA.map((exp, index) => (
            <div
              key={index}
              className="p-6 sm:p-8 bg-zinc-900/50 border border-zinc-800 rounded-2xl hover:border-zinc-700/80 transition-colors"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 pb-4 border-b border-zinc-800/80">
                <div>
                  <h3 className="text-xl font-bold text-white">
                    {lang === 'id' ? exp.role : exp.roleEn}
                  </h3>
                  {/* Clean unboxed metadata with separators */}
                  <div className="mt-1 flex flex-wrap items-center gap-2 text-xs font-mono text-zinc-400">
                    <span className="text-emerald-400 font-semibold">{exp.company}</span>
                    <span aria-hidden="true" className="text-zinc-600">·</span>
                    <span>{exp.location}</span>
                  </div>
                </div>

                <div className="text-xs font-mono text-zinc-400 flex items-center gap-1.5 shrink-0 bg-zinc-950/80 px-3 py-1.5 rounded-lg border border-zinc-800/80">
                  <Calendar className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{exp.period}</span>
                </div>
              </div>

              {/* Description */}
              <p className="mt-4 text-sm text-zinc-300 leading-relaxed">
                {lang === 'id' ? exp.description : exp.descriptionEn}
              </p>

              {/* Key Highlights */}
              <div className="mt-4 space-y-2">
                {(lang === 'id' ? exp.highlights : exp.highlightsEn).map((h, hIdx) => (
                  <div key={hIdx} className="flex items-start gap-2.5 text-xs text-zinc-400 leading-relaxed">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>

              {/* Technologies unboxed list */}
              <div className="mt-6 pt-4 border-t border-zinc-800/80 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-mono text-zinc-400">
                <span className="text-zinc-500">{lang === 'id' ? 'Stack:' : 'Tech:'}</span>
                {exp.tech.map((t, tIdx) => (
                  <React.Fragment key={t}>
                    <span className="text-zinc-300">{t}</span>
                    {tIdx < exp.tech.length - 1 && <span aria-hidden="true" className="text-zinc-700">·</span>}
                  </React.Fragment>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

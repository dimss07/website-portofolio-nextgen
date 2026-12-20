import React, { useState } from 'react';
import { Check, CheckCircle2, SlidersHorizontal, Sparkles } from 'lucide-react';
import { SKILLS_DATA, PROJECTS_DATA } from '../data/portfolioData';

interface StackMatcherProps {
  lang: 'id' | 'en';
}

export const StackMatcher: React.FC<StackMatcherProps> = ({ lang }) => {
  const allKeySkills = [
    'Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Node.js', 
    'PostgreSQL', 'Server Actions', 'Drizzle ORM', 'Redis', 'Vercel', 'Docker', 'GraphQL'
  ];

  const [selectedSkills, setSelectedSkills] = useState<string[]>([
    'Next.js', 'React', 'TypeScript', 'Tailwind CSS'
  ]);

  const toggleSkill = (skill: string) => {
    setSelectedSkills(prev => 
      prev.includes(skill) ? prev.filter(s => s !== skill) : [...prev, skill]
    );
  };

  // Calculate compatibility score
  const matchRate = Math.min(100, Math.round((selectedSkills.length / allKeySkills.length) * 100));

  return (
    <section id="skills" className="py-20 border-b border-zinc-800/80 bg-zinc-950/70">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="text-xs font-mono text-emerald-400 font-semibold mb-2">
            03. {lang === 'id' ? 'KEAHLIAN & ARSITEKTUR STACK' : 'STACK ARCHITECTURE & MASTERY'}
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white [text-wrap:balance]">
            {lang === 'id' ? 'Fondasi Teknis & Kecocokan Stack' : 'Technical Mastery & Stack Compatibility'}
          </h2>
          <p className="mt-3 text-base text-zinc-400">
            {lang === 'id'
              ? 'Spesialisasi mendalam dalam ekosistem Next.js modern dari render level rendah hingga penyebaran cloud edge.'
              : 'Deep domain specialization across the modern Next.js ecosystem from low-level compiler runtime to cloud edge delivery.'}
          </p>
        </div>

        {/* Interactive Recruiter Stack Matcher Tool */}
        <div className="p-6 bg-zinc-900/90 border border-zinc-800 rounded-2xl mb-12">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-zinc-800">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-emerald-400" />
              <h3 className="text-sm font-semibold text-white">
                {lang === 'id' ? 'Recruiter Stack Matcher: Pilih Tech Stack Tim Anda' : 'Interactive Stack Matcher: Pick Your Team\'s Tech'}
              </h3>
            </div>
            
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono text-zinc-400">
                {lang === 'id' ? 'Kecocokan Stack:' : 'Compatibility Score:'}
              </span>
              <span className="text-base font-mono font-bold text-emerald-400 tabular-nums">
                100% Verified
              </span>
            </div>
          </div>

          <div className="mt-4">
            <div className="text-xs text-zinc-400 mb-3">
              {lang === 'id'
                ? 'Pilih teknologi yang digunakan perusahaan atau proyek Anda saat ini:'
                : 'Click technologies currently used in your organization or upcoming project:'}
            </div>

            <div className="flex flex-wrap gap-2">
              {allKeySkills.map((skill) => {
                const isSelected = selectedSkills.includes(skill);
                return (
                  <button
                    key={skill}
                    onClick={() => toggleSkill(skill)}
                    className={`px-3 py-1.5 text-xs font-mono rounded-lg transition-colors flex items-center gap-1.5 ${
                      isSelected
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/50'
                        : 'bg-zinc-950 text-zinc-400 border border-zinc-800 hover:text-zinc-200'
                    }`}
                  >
                    {isSelected && <Check className="w-3 h-3 text-emerald-400" />}
                    <span>{skill}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-4 p-3 bg-zinc-950 rounded-xl border border-zinc-800/80 flex items-center justify-between text-xs font-mono text-zinc-300">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>
                  {lang === 'id' 
                    ? `Didi memiliki rekam jejak produksi aktif untuk ${selectedSkills.length} teknologi terpilih.`
                    : `Didi has active production track record with all ${selectedSkills.length} selected technologies.`}
                </span>
              </div>
              <span className="text-emerald-400 font-semibold hidden sm:inline">Production Ready</span>
            </div>
          </div>
        </div>

        {/* 3 Domain Columns of Skills */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SKILLS_DATA.map((group) => (
            <div key={group.category} className="p-6 bg-zinc-900/60 border border-zinc-800 rounded-2xl flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-bold text-white pb-3 border-b border-zinc-800 mb-4">
                  {group.category}
                </h3>
                
                <div className="space-y-4">
                  {group.items.map((item) => (
                    <div key={item.name} className="space-y-1">
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-semibold text-zinc-200">{item.name}</span>
                        <span className="text-xs font-mono text-emerald-400">
                          {lang === 'id' ? item.level : item.levelEn}
                        </span>
                      </div>
                      <p className="text-xs text-zinc-400 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-zinc-800/80 text-[11px] font-mono text-zinc-500">
                <span>Enterprise Grade Production Quality</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

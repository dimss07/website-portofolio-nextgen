import React, { useState } from 'react';
import { ArrowDown, Code2, Terminal, CheckCircle2, Copy, Check } from 'lucide-react';
import { motion } from 'motion/react';
import { HERO_WORKSPACE_IMAGE } from '../data/portfolioData';

import type { Variants } from 'motion/react';

interface HeroProps {
  lang: 'id' | 'en';
  onExploreProjects: () => void;
  onExploreLab: () => void;
}

export const Hero: React.FC<HeroProps> = ({ lang, onExploreProjects, onExploreLab }) => {
  const [copiedCmd, setCopiedCmd] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(true);

  const npxCommand = 'npx didimadat';

  const handleCopyCmd = () => {
    navigator.clipboard.writeText(npxCommand);
    setCopiedCmd(true);
    setTimeout(() => setCopiedCmd(false), 2000);
  };

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.05,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 14 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: 'easeOut',
      },
    },
  };

  return (
    <section className="relative overflow-hidden pt-12 pb-16 lg:pt-20 lg:pb-24 border-b border-zinc-800/70">
      {/* Subtle ambient background glow */}
      <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-emerald-500/5 blur-[120px] rounded-full" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Split-Screen 2-Column Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-stretch">
          
          {/* Left Column: Typographic Hierarchy with Motion */}
          <motion.div
            className="lg:col-span-7 flex flex-col justify-center space-y-6"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            
            {/* Clean Kicker / Subtitle without pills */}
            <motion.div variants={itemVariants} className="flex items-center gap-2 text-xs font-mono text-zinc-400">
              <span className="text-emerald-400 font-semibold">Senior Full-Stack Engineer</span>
              <span aria-hidden="true" className="text-zinc-600">·</span>
              <span>Next.js &amp; React Specialist</span>
              <span aria-hidden="true" className="text-zinc-600">·</span>
              <span>Jakarta, ID</span>
            </motion.div>

            {/* Main Headline with balanced wrap */}
            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.12] [text-wrap:balance]"
            >
              {lang === 'id' ? (
                <>
                  Membangun Web Modern yang <span className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-100 via-zinc-200 to-zinc-400">Cepat, Terukur, &amp; Elegan</span> dengan Next.js
                </>
              ) : (
                <>
                  Crafting Modern Web Apps with <span className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-100 via-zinc-200 to-zinc-400">High Velocity, Scale, &amp; Precision</span>
                </>
              )}
            </motion.h1>

            {/* Lead Paragraph */}
            <motion.p
              variants={itemVariants}
              className="text-base sm:text-lg text-zinc-300 leading-relaxed max-w-2xl font-normal"
            >
              {lang === 'id'
                ? 'Spesialis rekayasa arsitektur Next.js (App Router, Server Actions, PPR), integrasi cloud edge, dan antarmuka web berkinerja tinggi dengan skor Core Web Vitals 99%+. Mengubah sistem kompleks menjadi pengalaman pengguna yang mulus.'
                : 'Specializing in next-generation Next.js architecture (App Router, Server Actions, PPR), edge computing, and high-performance user interfaces with 99%+ Core Web Vitals. Bridging complex enterprise logic with seamless user experiences.'}
            </motion.p>

            {/* Interactive Terminal Kicker / CLI card with interactive animation */}
            <motion.div
              variants={itemVariants}
              whileHover={{ scale: 1.01 }}
              transition={{ duration: 0.2 }}
              className="flex items-center gap-3 p-2.5 bg-zinc-900/90 border border-zinc-800 rounded-xl max-w-md font-mono text-xs text-zinc-300 shadow-sm"
            >
              <Terminal className="w-4 h-4 text-emerald-400 shrink-0 ml-1" />
              <span className="text-zinc-500 select-none">$</span>
              <span className="font-semibold text-zinc-200 flex-1">{npxCommand}</span>
              <button
                onClick={handleCopyCmd}
                className="p-1.5 hover:bg-zinc-800 rounded-md text-zinc-400 hover:text-zinc-100 transition-colors flex items-center gap-1 active:scale-95"
                title="Salin perintah CLI"
                aria-label="Copy CLI command"
              >
                {copiedCmd ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-[10px] text-emerald-400 font-sans">Tersalin</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span className="text-[10px] font-sans">Copy</span>
                  </>
                )}
              </button>
            </motion.div>

            {/* Action Buttons */}
            <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={onExploreProjects}
                className="px-6 py-3 text-sm font-semibold text-zinc-950 bg-white hover:bg-zinc-100 active:scale-95 rounded-xl transition-all shadow-sm flex items-center gap-2"
              >
                <span>{lang === 'id' ? 'Jelajahi Proyek' : 'View Projects'}</span>
                <ArrowDown className="w-4 h-4" />
              </button>

              <button
                onClick={onExploreLab}
                className="px-6 py-3 text-sm font-semibold text-zinc-200 hover:text-white bg-zinc-900/80 hover:bg-zinc-900 active:scale-95 border border-zinc-800 rounded-xl transition-all flex items-center gap-2"
              >
                <Code2 className="w-4 h-4 text-emerald-400" />
                <span>{lang === 'id' ? 'Next.js Lab & Playground' : 'Next.js Lab Demo'}</span>
              </button>
            </motion.div>

            {/* Quick trust metrics indicator */}
            <motion.div variants={itemVariants} className="flex items-center gap-3 text-xs text-zinc-400 pt-1 font-mono">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>{lang === 'id' ? 'Tersedia untuk Kontrak & Konsultasi' : 'Available for contracts & consulting'}</span>
              </span>
              <span aria-hidden="true" className="text-zinc-700">|</span>
              <span>Next.js 15 Ready</span>
            </motion.div>
          </motion.div>

          {/* Right Column: Visual Container & Code Window with subtle float animation */}
          <motion.div
            className="lg:col-span-5 flex flex-col justify-center"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut', delay: 0.2 }}
          >
            <div className="relative group rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-900 shadow-2xl transition-all duration-300 hover:border-zinc-700">
              
              {/* Image with fallback */}
              {imageLoaded ? (
                <div className="relative aspect-[16/10] sm:aspect-[16/11] w-full overflow-hidden">
                  <img
                    src={HERO_WORKSPACE_IMAGE}
                    alt="Didi Madat engineering workspace setup with ultrawide monitors and code editor"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    onError={() => setImageLoaded(false)}
                    referrerPolicy="no-referrer"
                  />
                  {/* Subtle contrast overlay scrim */}
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-zinc-950/30 to-transparent pointer-events-none" />
                </div>
              ) : (
                <div className="aspect-[16/11] w-full flex flex-col items-center justify-center p-8 bg-zinc-900 text-center">
                  <Code2 className="w-12 h-12 text-zinc-600 mb-3" />
                  <p className="text-sm font-mono text-zinc-400">Engineering Studio Workspace</p>
                </div>
              )}

              {/* Foreground Technical Spec Overlay Card with float animation */}
              <div className="p-4 sm:p-5 bg-zinc-950/95 border-t border-zinc-800/80 backdrop-blur-sm space-y-2.5">
                <div className="flex items-center justify-between text-xs font-mono">
                  <div className="flex items-center gap-2 text-zinc-400">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 inline-block" />
                    <span>app/api/pipeline/route.ts</span>
                  </div>
                  <span className="text-zinc-500">Edge Runtime</span>
                </div>

                <div className="bg-zinc-900/90 rounded-lg p-3 font-mono text-[11px] text-zinc-300 overflow-x-auto border border-zinc-800">
                  <span className="text-zinc-500">// Next.js Streaming Server Response</span>
                  <br />
                  <span className="text-purple-400">export async function</span> <span className="text-amber-300">GET</span>() &#123;
                  <br />
                  &nbsp;&nbsp;<span className="text-purple-400">const</span> stream = <span className="text-blue-400">renderToReadableStream</span>(&lt;<span className="text-emerald-400">AppRoot</span> /&gt;);
                  <br />
                  &nbsp;&nbsp;<span className="text-purple-400">return new</span> <span className="text-amber-300">Response</span>(stream, &#123; headers: &#123; <span className="text-emerald-300">'Content-Type'</span>: <span className="text-emerald-300">'text/html'</span> &#125; &#125;);
                  <br />
                  &#125;
                </div>

                <div className="flex items-center justify-between text-[11px] text-zinc-400 pt-1">
                  <span>P99 Latency: <strong className="text-zinc-200 font-mono">18ms</strong></span>
                  <span>Bundle: <strong className="text-zinc-200 font-mono">0 KB Client JS</strong></span>
                  <span>Cache: <strong className="text-emerald-400 font-mono">HIT (Edge)</strong></span>
                </div>
              </div>

            </div>
          </motion.div>

        </div>

        {/* Full-Width 4-Column Metric Strip with viewport reveal */}
        <motion.div
          className="mt-16 pt-10 border-t border-zinc-800/80 grid grid-cols-2 lg:grid-cols-4 gap-8"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35, ease: 'easeOut' }}
        >
          <div className="transition-transform hover:-translate-y-1 duration-200">
            <div className="text-3xl lg:text-4xl font-extrabold text-white font-mono tracking-tight tabular-nums">
              6+ <span className="text-emerald-400 text-xl font-normal">Tahun</span>
            </div>
            <p className="mt-1 text-xs text-zinc-400 font-medium">
              {lang === 'id' ? 'Pengalaman Rekayasa Web' : 'Software Engineering Experience'}
            </p>
          </div>

          <div className="transition-transform hover:-translate-y-1 duration-200">
            <div className="text-3xl lg:text-4xl font-extrabold text-white font-mono tracking-tight tabular-nums">
              40+ <span className="text-emerald-400 text-xl font-normal">Apps</span>
            </div>
            <p className="mt-1 text-xs text-zinc-400 font-medium">
              {lang === 'id' ? 'Proyek Next.js & React Terkirim' : 'Shipped Next.js & React Apps'}
            </p>
          </div>

          <div className="transition-transform hover:-translate-y-1 duration-200">
            <div className="text-3xl lg:text-4xl font-extrabold text-white font-mono tracking-tight tabular-nums">
              99.8% <span className="text-emerald-400 text-xl font-normal">CWV</span>
            </div>
            <p className="mt-1 text-xs text-zinc-400 font-medium">
              {lang === 'id' ? 'Rata-rata Core Web Vitals' : 'Average Core Web Vitals Pass Rate'}
            </p>
          </div>

          <div className="transition-transform hover:-translate-y-1 duration-200">
            <div className="text-3xl lg:text-4xl font-extrabold text-white font-mono tracking-tight tabular-nums">
              10M+ <span className="text-emerald-400 text-xl font-normal">MAU</span>
            </div>
            <p className="mt-1 text-xs text-zinc-400 font-medium">
              {lang === 'id' ? 'Pengguna Aktif Terlayani' : 'Monthly Active Users Served'}
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

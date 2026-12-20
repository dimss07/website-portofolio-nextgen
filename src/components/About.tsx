import React, { useState } from 'react';
import { DEVELOPER_AVATAR_IMAGE } from '../data/portfolioData';
import { FileText, X, Award, Printer } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface AboutProps {
  lang: 'id' | 'en';
}

export const About: React.FC<AboutProps> = ({ lang }) => {
  const [showCvModal, setShowCvModal] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('didimadat@gmail.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <section id="about" className="py-20 border-b border-zinc-800/80 bg-zinc-950/70">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="text-xs font-mono text-emerald-400 font-semibold mb-2">
            05. {lang === 'id' ? 'TENTANG SAYA' : 'ABOUT ME'}
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white [text-wrap:balance]">
            {lang === 'id' ? 'Filosofi Rekayasa & Dedikasi' : 'Engineering Philosophy & Dedication'}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Avatar Column */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative group max-w-sm w-full">
              <div className="aspect-square w-full rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-900 shadow-2xl">
                <img
                  src={DEVELOPER_AVATAR_IMAGE}
                  alt="Didi Madat - Senior Next.js Developer"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Status footer card */}
              <div className="mt-4 p-3 bg-zinc-900/90 border border-zinc-800 rounded-xl flex items-center justify-between text-xs font-mono">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  <span className="text-zinc-200">didimadat@gmail.com</span>
                </div>
                <button
                  onClick={handleCopyEmail}
                  className="text-zinc-400 hover:text-white transition-colors active:scale-95"
                  title="Salin email"
                >
                  {copiedEmail ? <span className="text-emerald-400">Tersalin!</span> : <span>Salin</span>}
                </button>
              </div>
            </div>
          </div>

          {/* Bio & Philosophy Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-4 text-base text-zinc-300 leading-relaxed font-normal">
              <p>
                {lang === 'id' ? (
                  <>
                    Halo! Saya <strong className="text-white">Didi Madat</strong>, seorang Senior Full-Stack Engineer dengan fokus utama pada ekosistem <strong className="text-emerald-400">Next.js</strong>, <strong className="text-white">React</strong>, dan <strong className="text-white">TypeScript</strong>.
                  </>
                ) : (
                  <>
                    Hello! I'm <strong className="text-white">Didi Madat</strong>, a Senior Full-Stack Engineer deeply focused on the <strong className="text-emerald-400">Next.js</strong>, <strong className="text-white">React</strong>, and <strong className="text-white">TypeScript</strong> ecosystem.
                  </>
                )}
              </p>

              <p>
                {lang === 'id'
                  ? 'Saya percaya bahwa web modern harus cepat secara default. Filosofi rekayasa saya berpusat pada: zero unnecessary client bundle, pemanfaatan optimal HTTP caching & edge execution, serta perancangan antarmuka yang tidak hanya indah secara visual tetapi juga ramah aksesibilitas (WCAG AA) dan berkinerja stabil di berbagai kondisi jaringan.'
                  : 'I believe modern web applications should be fast by default. My engineering philosophy revolves around: zero unnecessary client bundle weight, optimal edge execution & caching, and building interfaces that are not just aesthetically refined, but deeply accessible (WCAG AA) and resilient across diverse devices.'}
              </p>

              <p>
                {lang === 'id'
                  ? 'Dalam 6+ tahun terakhir, saya telah membantu startup hingga perusahaan multinasional merancang produk digital yang melayani jutaan pengguna aktif, dengan rekam jejak migrasi arsitektur yang mulus dan minim downtime.'
                  : 'Over the past 6+ years, I have helped fast-scaling startups and enterprises build digital products serving millions of active users, with seamless architectural migrations and zero downtime.'}
              </p>
            </div>

            {/* Core Values 3-point grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 font-mono text-xs">
              <div className="p-3 bg-zinc-900/60 border border-zinc-800 rounded-xl transition-transform hover:-translate-y-0.5 duration-200">
                <div className="text-emerald-400 font-bold mb-1">01. Server-First</div>
                <div className="text-zinc-400 text-[11px]">Memaksimalkan komputasi server untuk menjaga bundle browser seringan mungkin.</div>
              </div>

              <div className="p-3 bg-zinc-900/60 border border-zinc-800 rounded-xl transition-transform hover:-translate-y-0.5 duration-200">
                <div className="text-emerald-400 font-bold mb-1">02. Type-Safety</div>
                <div className="text-zinc-400 text-[11px]">TypeScript end-to-end dari database schema, server actions, hingga UI components.</div>
              </div>

              <div className="p-3 bg-zinc-900/60 border border-zinc-800 rounded-xl transition-transform hover:-translate-y-0.5 duration-200">
                <div className="text-emerald-400 font-bold mb-1">03. Web Vitals</div>
                <div className="text-zinc-400 text-[11px]">Komitmen tanpa kompromi untuk LCP &lt; 1.0 detik dan nol layout shift.</div>
              </div>
            </div>

            {/* Resume / CV Modal Trigger */}
            <div className="pt-2 flex items-center gap-4">
              <button
                onClick={() => setShowCvModal(true)}
                className="px-5 py-2.5 bg-zinc-900 hover:bg-zinc-800 active:scale-95 border border-zinc-700/80 text-white font-semibold text-xs rounded-xl transition-all flex items-center gap-2 shadow-sm"
              >
                <FileText className="w-4 h-4 text-emerald-400" />
                <span>{lang === 'id' ? 'Lihat Resume / CV Lengkap' : 'View Full Resume / CV'}</span>
              </button>

              <a
                href="#contact"
                className="text-xs font-mono text-zinc-400 hover:text-white transition-colors underline underline-offset-4"
              >
                {lang === 'id' ? 'Konsultasi Proyek →' : 'Book a Consultation →'}
              </a>
            </div>
          </div>

        </div>

        {/* Interactive Resume Modal with smooth animated entrance */}
        <AnimatePresence>
          {showCvModal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
              onClick={() => setShowCvModal(false)}
            >
              <motion.div 
                initial={{ scale: 0.94, opacity: 0, y: 12 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.94, opacity: 0, y: 12 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
                className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-zinc-950 border border-zinc-800 rounded-2xl shadow-2xl p-6 sm:p-10"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Actions Header */}
                <div className="flex items-center justify-between pb-6 border-b border-zinc-800">
                  <div className="flex items-center gap-2">
                    <Award className="w-5 h-5 text-emerald-400" />
                    <span className="text-xs font-mono text-zinc-300 uppercase tracking-wider">
                      Curriculum Vitae — Didi Madat
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => window.print()}
                      className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white transition-colors"
                      title="Cetak CV"
                    >
                      <Printer className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setShowCvModal(false)}
                      className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white transition-colors"
                      title="Tutup"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Printable CV Content */}
                <div className="py-6 space-y-6">
                  <div>
                    <h1 className="text-2xl font-bold text-white">Didi Madat</h1>
                    <p className="text-xs font-mono text-emerald-400 mt-1">
                      Senior Full-Stack &amp; Next.js Engineer · didimadat@gmail.com · Jakarta, ID
                    </p>
                  </div>

                  <div className="border-t border-zinc-800/80 pt-4">
                    <h2 className="text-xs font-mono uppercase text-zinc-400 font-semibold mb-2">Ringkasan Profesional</h2>
                    <p className="text-xs text-zinc-300 leading-relaxed">
                      Senior Engineer dengan 6+ tahun rekam jejak membangun aplikasi web modern berskala enterprise. Spesialisasi pada Next.js 15, React 19, arsitektur App Router, TypeScript, dan optimasi performa edge. Terbukti meningkatkan Core Web Vitals hingga 65% dan menghemat biaya compute server.
                    </p>
                  </div>

                  <div className="border-t border-zinc-800/80 pt-4">
                    <h2 className="text-xs font-mono uppercase text-zinc-400 font-semibold mb-3">Keahlian Inti</h2>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs font-mono text-zinc-300">
                      <div>· Next.js 15 (App Router)</div>
                      <div>· React 19 &amp; Server Actions</div>
                      <div>· TypeScript &amp; Node.js</div>
                      <div>· Tailwind CSS v4</div>
                      <div>· PostgreSQL &amp; Drizzle</div>
                      <div>· Turbopack &amp; Vite</div>
                      <div>· Vitest &amp; Playwright</div>
                      <div>· Edge Middleware &amp; Vercel</div>
                      <div>· Web Vitals &amp; SEO</div>
                    </div>
                  </div>

                  <div className="border-t border-zinc-800/80 pt-4">
                    <h2 className="text-xs font-mono uppercase text-zinc-400 font-semibold mb-3">Pendidikan &amp; Sertifikasi</h2>
                    <div className="text-xs text-zinc-300 space-y-1">
                      <div className="font-semibold text-white">Sarjana Ilmu Komputer (S.Kom)</div>
                      <div className="text-zinc-500 font-mono">Universitas Indonesia · IPK 3.84/4.00</div>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-zinc-800 flex justify-end">
                  <button
                    onClick={() => setShowCvModal(false)}
                    className="px-4 py-2 text-xs font-semibold bg-white text-zinc-950 rounded-lg active:scale-95 transition-transform"
                  >
                    Tutup
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};

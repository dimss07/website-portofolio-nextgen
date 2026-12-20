import React, { useState } from 'react';
import { Mail, Copy, Check, Send, ArrowUpRight, Github, Linkedin, MessageSquare, Clock, ShieldCheck } from 'lucide-react';

interface ContactProps {
  lang: 'id' | 'en';
}

export const Contact: React.FC<ContactProps> = ({ lang }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState('Next.js Full-Stack App');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const myEmail = 'didimadat@gmail.com';

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(myEmail);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    setIsSubmitting(true);

    // Simulate instant safe submission & prepare mailto fallback
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      
      // Also open user's email client if desired
      const subject = encodeURIComponent(`Project Inquiry: ${projectType} from ${name}`);
      const body = encodeURIComponent(`Hi Didi,\n\nName: ${name}\nEmail: ${email}\nProject Type: ${projectType}\n\nMessage:\n${message}`);
      window.location.href = `mailto:${myEmail}?subject=${subject}&body=${body}`;
    }, 800);
  };

  return (
    <section id="contact" className="py-20 border-b border-zinc-800/80 bg-zinc-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="text-xs font-mono text-emerald-400 font-semibold mb-2">
            06. {lang === 'id' ? 'KOLABORASI & KONTAK' : 'COLLABORATION & CONTACT'}
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white [text-wrap:balance]">
            {lang === 'id' ? 'Mari Realisasikan Proyek Web Anda' : 'Let\'s Build Something Exceptional Together'}
          </h2>
          <p className="mt-3 text-base text-zinc-400">
            {lang === 'id'
              ? 'Terbuka untuk posisi Senior/Lead Next.js Engineer, konsultasi arsitektur web, atau pengembangan produk MVP berkinerja tinggi.'
              : 'Open for Senior/Lead Next.js roles, frontend architectural advisory, and high-velocity full-stack builds.'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Direct Info & Trust Markers */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Direct Email Card */}
            <div className="p-6 bg-zinc-900/80 border border-zinc-800 rounded-2xl space-y-4">
              <div className="text-xs font-mono text-zinc-400">
                {lang === 'id' ? 'Email Utama:' : 'Direct Mail:'}
              </div>
              <div className="flex items-center justify-between gap-3 p-3 bg-zinc-950 border border-zinc-800 rounded-xl font-mono text-xs sm:text-sm text-zinc-200">
                <span className="truncate">{myEmail}</span>
                <button
                  onClick={handleCopyEmail}
                  className="p-1.5 hover:bg-zinc-800 rounded-md text-zinc-400 hover:text-white transition-colors flex items-center gap-1 shrink-0"
                  title="Salin email"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-400" />
                      <span className="text-[10px] text-emerald-400 font-sans">Tersalin</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span className="text-[10px] font-sans">Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center gap-2 text-xs text-zinc-400 font-mono">
                <Clock className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>{lang === 'id' ? 'Respon rata-rata dalam 24 jam' : 'Typical response within 24 hours'}</span>
              </div>
            </div>

            {/* Social & Code Repositories */}
            <div className="p-6 bg-zinc-900/40 border border-zinc-800 rounded-2xl space-y-4">
              <div className="text-xs font-mono text-zinc-400 uppercase tracking-wider">
                {lang === 'id' ? 'Jejaring & Komunitas:' : 'Connect & Profiles:'}
              </div>

              <div className="space-y-2 text-sm font-mono">
                <a
                  href="https://github.com/didimadat"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between p-2.5 rounded-xl hover:bg-zinc-900 text-zinc-300 hover:text-white transition-colors border border-transparent hover:border-zinc-800"
                >
                  <div className="flex items-center gap-2.5">
                    <Github className="w-4 h-4 text-emerald-400" />
                    <span>github.com/didimadat</span>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500" />
                </a>

                <a
                  href="https://linkedin.com/in/didimadat"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between p-2.5 rounded-xl hover:bg-zinc-900 text-zinc-300 hover:text-white transition-colors border border-transparent hover:border-zinc-800"
                >
                  <div className="flex items-center gap-2.5">
                    <Linkedin className="w-4 h-4 text-blue-400" />
                    <span>linkedin.com/in/didimadat</span>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500" />
                </a>
              </div>
            </div>

            {/* Availability Badge */}
            <div className="p-4 bg-zinc-900/30 border border-zinc-800/80 rounded-xl text-xs text-zinc-400 flex items-center gap-3 font-mono">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>{lang === 'id' ? 'Tersedia untuk Kontrak Remote Global & On-Site Jakarta' : 'Available for Global Remote & Jakarta On-Site'}</span>
            </div>

          </div>

          {/* Right Column: Interactive Contact Form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 bg-zinc-900/80 border border-zinc-800 rounded-2xl shadow-xl">
              
              {submitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-12 h-12 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto">
                    <Check className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-white">
                    {lang === 'id' ? 'Pesan Anda Telah Disiapkan!' : 'Message Prepared!'}
                  </h3>
                  <p className="text-sm text-zinc-400 max-w-md mx-auto">
                    {lang === 'id'
                      ? 'Klien email Anda dibuka dengan draf pesan. Anda juga dapat mengirim email langsung ke didimadat@gmail.com.'
                      : 'Your email client has been opened with the drafted inquiry. You can also directly write to didimadat@gmail.com.'}
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-4 py-2 text-xs font-semibold bg-zinc-800 hover:bg-zinc-700 text-white rounded-lg transition-colors"
                  >
                    {lang === 'id' ? 'Kirim Pesan Lain' : 'Send Another Note'}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono text-zinc-400 mb-1.5">
                        {lang === 'id' ? 'Nama Lengkap *' : 'Your Name *'}
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Budi Santoso"
                        className="w-full px-3.5 py-2.5 bg-zinc-950 border border-zinc-800 rounded-xl text-xs text-white focus:outline-none focus:border-emerald-500 transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-zinc-400 mb-1.5">
                        {lang === 'id' ? 'Alamat Email *' : 'Email Address *'}
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="e.g. budi@company.com"
                        className="w-full px-3.5 py-2.5 bg-zinc-950 border border-zinc-800 rounded-xl text-xs text-white focus:outline-none focus:border-emerald-500 transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-zinc-400 mb-1.5">
                      {lang === 'id' ? 'Kebutuhan Proyek / Role' : 'Project Scope / Role Interest'}
                    </label>
                    <select
                      value={projectType}
                      onChange={(e) => setProjectType(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-zinc-950 border border-zinc-800 rounded-xl text-xs text-white focus:outline-none focus:border-emerald-500 transition-colors"
                    >
                      <option value="Next.js Full-Stack App">Next.js Full-Stack Application</option>
                      <option value="React SPA to Next.js Migration">Migrasi React SPA ke Next.js App Router</option>
                      <option value="Core Web Vitals & Performance Audit">Audit Performa &amp; Core Web Vitals</option>
                      <option value="Full-time / Contract Senior Role">Full-time / Contract Senior Engineering Role</option>
                      <option value="Other">Lainnya / Other Discussion</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-zinc-400 mb-1.5">
                      {lang === 'id' ? 'Deskripsi Ringkas *' : 'Brief Details *'}
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={lang === 'id' ? 'Ceritakan tentang kebutuhan proyek, estimasi timeline, atau detail peran tim Anda...' : 'Tell me about the goals, timeline, and tech stack expectations...'}
                      className="w-full px-3.5 py-2.5 bg-zinc-950 border border-zinc-800 rounded-xl text-xs text-white focus:outline-none focus:border-emerald-500 transition-colors"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3 px-6 bg-white hover:bg-zinc-100 text-zinc-950 font-semibold text-xs rounded-xl transition-colors flex items-center justify-center gap-2 shadow-sm"
                  >
                    {isSubmitting ? (
                      <span>{lang === 'id' ? 'Mengirimkan...' : 'Submitting...'}</span>
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5" />
                        <span>{lang === 'id' ? 'Kirim Pesan Kolaborasi' : 'Send Project Inquiry'}</span>
                      </>
                    )}
                  </button>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

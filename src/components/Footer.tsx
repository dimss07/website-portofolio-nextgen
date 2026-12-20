import React from 'react';
import { ArrowUp } from 'lucide-react';

interface FooterProps {
  lang: 'id' | 'en';
}

export const Footer: React.FC<FooterProps> = ({ lang }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-12 bg-zinc-950 border-t border-zinc-900 text-xs text-zinc-500">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        
        {/* Brand & Copyright */}
        <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left">
          <span className="font-mono font-bold text-zinc-300">Didi Madat</span>
          <span className="hidden sm:inline text-zinc-700">·</span>
          <span>© {new Date().getFullYear()} Didi Madat. {lang === 'id' ? 'Hak cipta dilindungi.' : 'All rights reserved.'}</span>
        </div>

        {/* Tech Specs Quiet Note */}
        <div className="font-mono text-[11px] text-zinc-400">
          <span>Architected with Next.js &amp; Tailwind CSS</span>
        </div>

        {/* Back to top */}
        <button
          onClick={scrollToTop}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors border border-zinc-800"
          aria-label="Kembali ke atas"
        >
          <span>{lang === 'id' ? 'Ke Atas' : 'Back to Top'}</span>
          <ArrowUp className="w-3.5 h-3.5" />
        </button>

      </div>
    </footer>
  );
};

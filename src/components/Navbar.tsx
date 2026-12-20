import React, { useState } from 'react';
import { Menu, X, ArrowUpRight, Globe } from 'lucide-react';

interface NavbarProps {
  lang: 'id' | 'en';
  onToggleLang: () => void;
  onOpenContact: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ lang, onToggleLang, onOpenContact }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: '#about', labelId: 'Tentang', labelEn: 'About' },
    { href: '#projects', labelId: 'Proyek', labelEn: 'Projects' },
    { href: '#lab', labelId: 'Next.js Lab', labelEn: 'Next.js Lab' },
    { href: '#skills', labelId: 'Keahlian', labelEn: 'Skills' },
    { href: '#experience', labelId: 'Pengalaman', labelEn: 'Experience' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-800/80 bg-zinc-950/85 backdrop-blur-md transition-colors">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        
        {/* Zone 1: Single text element wordmark */}
        <a 
          href="#" 
          className="text-lg font-bold tracking-tight text-zinc-100 hover:text-white transition-colors whitespace-nowrap shrink-0 flex items-center gap-2"
        >
          <span className="font-mono text-zinc-400">&lt;</span>
          <span>Didi Madat</span>
          <span className="font-mono text-zinc-500">.dev /&gt;</span>
        </a>

        {/* Zone 2: 4-5 clean single-line text navigation links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-400">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-zinc-100 transition-colors whitespace-nowrap shrink-0"
            >
              {lang === 'id' ? link.labelId : link.labelEn}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action button + subtle lang toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={onToggleLang}
            className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-mono text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900 border border-zinc-800 rounded-md transition-colors"
            title="Ganti Bahasa / Switch Language"
            aria-label="Toggle Language"
          >
            <Globe className="w-3.5 h-3.5" />
            <span className="font-semibold uppercase">{lang}</span>
          </button>

          <button
            onClick={onOpenContact}
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-zinc-950 bg-zinc-100 hover:bg-white rounded-lg transition-colors whitespace-nowrap shrink-0 shadow-sm"
          >
            <span>{lang === 'id' ? 'Hubungi Saya' : "Let's Talk"}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-zinc-400 hover:text-zinc-100 focus:outline-none"
            aria-label="Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-zinc-800 bg-zinc-950 px-4 py-4 space-y-3">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block py-1.5 text-sm font-medium text-zinc-300 hover:text-white"
            >
              {lang === 'id' ? link.labelId : link.labelEn}
            </a>
          ))}
          <div className="pt-2 border-t border-zinc-800/80">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenContact();
              }}
              className="w-full flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold text-zinc-950 bg-zinc-100 hover:bg-white rounded-lg transition-colors"
            >
              <span>{lang === 'id' ? 'Hubungi Saya' : "Let's Talk"}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

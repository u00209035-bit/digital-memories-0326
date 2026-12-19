'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { useBookNav } from './BookTransition';
import { useArchive } from './ArchiveProvider';
import { useLang } from '@/lib/i18n';
import { Menu, X, ShieldCheck } from 'lucide-react';

export default function Navbar() {
  const pathname = usePathname();
  const { navigateWithBook } = useBookNav();
  const { realtimeStatus } = useArchive();
  const [open, setOpen] = useState(false);
  const { lang, setLang, t } = useLang();

  const navLink = (href, label, useBook = false) => {
    const active = pathname === href || (href !== '/' && pathname.startsWith(href));
    if (useBook) {
      return (
        <button
          onClick={() => { setOpen(false); navigateWithBook(href, label); }}
          className={`px-3 py-1.5 rounded-full font-mono text-xs transition-colors ${
            active ? 'bg-ivory/10 text-gold' : 'text-muted hover:text-ivory'
          }`}
        >
          {label}
        </button>
      );
    }
    return (
      <Link
        href={href}
        onClick={() => setOpen(false)}
        className={`px-3 py-1.5 rounded-full font-mono text-xs transition-colors ${
          active ? 'bg-ivory/10 text-gold' : 'text-muted hover:text-ivory'
        }`}
      >
        {label}
      </Link>
    );
  };

  return (
    <header className="sticky top-0 z-40 border-b border-ivory/10 bg-obsidian/85 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3">
          <span className="font-serif text-2xl font-semibold text-ivory tracking-tight">03/26</span>
          <span className="hidden sm:inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-muted">
            <span className={`w-1.5 h-1.5 rounded-full ${realtimeStatus === 'live' ? 'bg-emerald-400' : 'bg-gold animate-pulse'}`} />
            {realtimeStatus === 'live' ? t('live') : t('sync')}
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {navLink('/', t('home'))}
          {navLink('/students', t('students'), true)}
          {navLink('/teachers', t('teachers'))}
          {navLink('/memories', t('memories'))}
          {navLink('/timeline', t('timeline'))}
          {navLink('/about', t('about'))}
          {navLink('/capsule', t('capsule'))}
        </nav>

        <div className="flex items-center gap-2">
          <div className="flex rounded-full border border-ivory/15 overflow-hidden font-mono text-[10px]">
            {['uz', 'ru', 'en'].map((l) => (
              <button key={l} onClick={() => setLang(l)} aria-label={l} className={`px-2 py-1 uppercase ${lang === l ? 'bg-ivory text-obsidian font-semibold' : 'text-muted'}`}>{l}</button>
            ))}
          </div>
          <Link
            href="/admin/dashboard"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-charcoal border border-ivory/15 hover:border-gold/50 font-mono text-[11px] text-ivory transition-colors"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-gold" />
            <span>Admin</span>
          </Link>
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden p-2 rounded-lg border border-ivory/15 text-ivory"
            aria-label="Menu"
          >
            {open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-ivory/10 bg-charcoal px-4 py-4 flex flex-col gap-2">
          {navLink('/', t('home'))}
          {navLink('/students', t('students'), true)}
          {navLink('/teachers', t('teachers'))}
          {navLink('/memories', t('memories'))}
          {navLink('/timeline', t('timeline'))}
          {navLink('/about', t('about'))}
          {navLink('/capsule', t('capsule'))}
        </div>
      )}
    </header>
  );
}

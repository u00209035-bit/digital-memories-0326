'use client';

import { useLang } from '@/lib/i18n';
export default function Footer() {
  const { t } = useLang();
  return (
    <footer className="border-t border-ivory/10 bg-obsidian">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16 text-center">
        <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-gold">03/26 · Digital Archive</span>
        <h2 className="font-serif italic text-2xl sm:text-4xl text-ivory mt-3 mb-4">
          "One day, these will be the good old days."
        </h2>
        <p className="text-muted text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
          {t('footerText')}
        </p>
      </div>
      <div className="border-t border-ivory/10 py-6 px-4 sm:px-6 max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 font-mono text-[11px] text-muted">
        <span>03/26 — One group. Different stories. Endless memories.</span>
        <span>Supabase Realtime · Netlify Ready</span>
      </div>
    </footer>
  );
}

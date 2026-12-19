'use client';

import { useLang } from '@/lib/i18n';
import { useArchive } from '@/components/ArchiveProvider';

export default function AboutPage() {
  const { t } = useLang();
  const { settings } = useArchive();

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-8">
      <div className="border-b border-ivory/10 pb-6">
        <span className="font-mono text-xs uppercase tracking-[0.25em] text-gold">06 · {t('about')}</span>
        <h1 className="font-serif text-4xl sm:text-5xl text-ivory mt-2">{t('aboutTitle')}</h1>
        <p className="font-serif italic text-xl text-gold mt-2">{settings.motto}</p>
      </div>

      <div className="grid sm:grid-cols-2 gap-6">
        <div className="bg-charcoal border border-ivory/10 rounded-2xl p-6 space-y-2">
          <span className="font-mono text-xs text-gold">{t('school')}</span>
          <p className="text-ivory/85">{settings.location}</p>
        </div>
        <div className="bg-charcoal border border-ivory/10 rounded-2xl p-6 space-y-2">
          <span className="font-mono text-xs text-gold">{t('mentors')}</span>
          <p className="text-ivory/85">{settings.mentors}</p>
        </div>
      </div>

      <div className="bg-charcoal border border-ivory/10 rounded-2xl p-6 space-y-3">
        <span className="font-mono text-xs text-gold">{t('values')}</span>
        <div className="flex flex-wrap gap-2">
          {(settings.values_list || []).map((v, i) => (
            <span key={i} className="px-4 py-1.5 rounded-full bg-obsidian border border-ivory/15 text-sm text-ivory">{v}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

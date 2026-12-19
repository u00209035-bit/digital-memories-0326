'use client';

import { useLang } from '@/lib/i18n';
import { useArchive } from '@/components/ArchiveProvider';

export default function TimelinePage() {
  const { t } = useLang();
  const { timeline } = useArchive();

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      <div className="border-b border-ivory/10 pb-6">
        <span className="font-mono text-xs uppercase tracking-[0.25em] text-gold">05 · {t('timeline')}</span>
        <h1 className="font-serif text-4xl sm:text-5xl text-ivory mt-2">{t('tlTitle')}</h1>
      </div>

      <div className="border-l border-gold/30 pl-8 space-y-8">
        {timeline.map((item) => (
          <div key={item.id} className="relative bg-charcoal border border-ivory/10 rounded-2xl p-6">
            <span className="absolute -left-[41px] top-7 w-4 h-4 rounded-full bg-obsidian border-2 border-gold" />
            <div className="font-mono text-xs text-gold">{[item.phase, item.date].filter(Boolean).join(' · ')}</div>
            {item.photo_url && <img src={item.photo_url} alt={item.title} className="rounded-xl w-full max-h-80 object-cover my-3" />}
            <h2 className="font-serif text-2xl text-ivory mt-1">{item.title}</h2>
            <p className="text-muted text-sm mt-2">{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

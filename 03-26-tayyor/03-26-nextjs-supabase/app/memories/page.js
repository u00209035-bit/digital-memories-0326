'use client';

import { useLang } from '@/lib/i18n';
import { useState } from 'react';
import { useArchive } from '@/components/ArchiveProvider';

const CATEGORIES = ['All', 'First Days', 'Classroom', 'Events', 'Funny Moments', 'Celebrations', 'Unforgettable Days'];

export default function MemoriesPage() {
  const { t } = useLang();
  const { memories } = useArchive();
  const [cat, setCat] = useState('All');

  const filtered = cat === 'All' ? memories : memories.filter((m) => m.category === cat);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-8">
      <div className="border-b border-ivory/10 pb-6">
        <span className="font-mono text-xs uppercase tracking-[0.25em] text-gold">04 · {t('memories')}</span>
        <h1 className="font-serif text-4xl sm:text-5xl text-ivory mt-2">{t('memTitle')}</h1>
        <div className="flex flex-wrap gap-2 mt-5">
          {CATEGORIES.map((c) => (
            <button
              key={c === 'All' ? t('all') : t('cat:' + c)}
              onClick={() => setCat(c)}
              className={`px-3.5 py-1.5 rounded-full font-mono text-xs ${cat === c ? 'bg-ivory text-obsidian font-semibold' : 'bg-charcoal text-muted border border-ivory/10'}`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {filtered.map((m) => (
          <article key={m.id} className="bg-charcoal border border-ivory/10 rounded-2xl overflow-hidden">
            {m.image_url && (m.media_type === 'video' ? <video src={m.image_url} controls className="w-full h-52 object-cover" /> : <img src={m.image_url} alt={m.title} className="w-full h-52 object-cover" />)}
            <div className="p-5 space-y-2">
              <div className="font-mono text-[11px] text-gold">{m.category} · {m.date}</div>
              <h2 className="font-serif text-xl text-ivory">{m.title}</h2>
              <p className="text-muted text-sm">{m.description}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

'use client';

import { useState } from 'react';
import { useArchive } from '@/components/ArchiveProvider';
import { useBookNav } from '@/components/BookTransition';
import { useLang } from '@/lib/i18n';
import { ArrowUpRight } from 'lucide-react';

export default function StudentsPage() {
  const { students } = useArchive();
  const { navigateWithBook } = useBookNav();
  const { t } = useLang();
  const [filter, setFilter] = useState('all');

  const filtered = students.filter((s) => {
    if (filter === 'featured') return s.featured;
    return true;
  });

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-ivory/10 pb-6">
        <div>
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-gold">02 · {t('students')}</span>
          <h1 className="font-serif text-4xl sm:text-5xl text-ivory mt-2">{t('students')} ({students.length})</h1>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-1.5 rounded-full font-mono text-xs ${filter === 'all' ? 'bg-ivory text-obsidian font-semibold' : 'bg-charcoal text-muted border border-ivory/10'}`}
          >
            {t('all')}
          </button>
          <button
            onClick={() => setFilter('featured')}
            className={`px-4 py-1.5 rounded-full font-mono text-xs ${filter === 'featured' ? 'bg-ivory text-obsidian font-semibold' : 'bg-charcoal text-muted border border-ivory/10'}`}
          >
            {t('featured')}
          </button>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((s) => (
          <article key={s.id} className="bg-charcoal border border-ivory/10 rounded-2xl overflow-hidden hover:border-gold/50 transition-all flex flex-col justify-between group">
            <div>
              <div className="aspect-[4/3] bg-slateCard overflow-hidden flex items-center justify-center">
                {s.avatar_url ? (
                  <img src={s.avatar_url} alt={s.full_name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                ) : (
                  <span className="font-serif text-5xl text-gold/80">
                    {s.full_name.split(' ').map((w) => w[0]).slice(0, 2).join('')}
                  </span>
                )}
              </div>
              <div className="p-6 space-y-2">
                <h2 className="font-serif text-2xl text-ivory group-hover:text-gold transition-colors">{s.full_name}</h2>
                <p className="text-muted text-sm leading-relaxed line-clamp-3">{s.short_bio}</p>
              </div>
            </div>
            <div className="px-6 pb-6 pt-3 border-t border-ivory/10 flex items-center justify-between">
              <span className="font-mono text-[11px] text-muted">/students/{s.slug}</span>
              <button
                onClick={() => navigateWithBook(`/students/${s.slug}`, s.full_name)}
                className="inline-flex items-center gap-1 font-mono text-xs text-gold hover:text-ivory"
              >
                <span>{t('open')}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

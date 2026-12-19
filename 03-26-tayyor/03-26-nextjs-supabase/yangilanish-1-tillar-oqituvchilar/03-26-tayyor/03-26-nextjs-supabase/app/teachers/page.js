'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useArchive } from '@/components/ArchiveProvider';
import { useLang } from '@/lib/i18n';

export default function TeachersPage() {
  const { teachers } = useArchive();
  const { t } = useLang();
  const [q, setQ] = useState('');
  const list = teachers.filter((x) => `${x.full_name} ${x.subject || ''}`.toLowerCase().includes(q.toLowerCase()));
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-ivory/10 pb-6">
        <h1 className="font-serif text-4xl sm:text-5xl text-ivory">{t('teachers')} ({teachers.length})</h1>
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t('search')} aria-label={t('search')} className="bg-charcoal border border-ivory/15 rounded-full px-4 py-2 text-sm text-ivory" />
      </div>
      {list.length === 0 && <p className="text-muted text-center py-10">{t('noTeachers')}</p>}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {list.map((x) => (
          <Link key={x.id} href={`/teachers/${x.slug}`} className="bg-charcoal border border-ivory/10 rounded-2xl overflow-hidden hover:border-gold/50 transition-all group">
            <div className="aspect-[4/3] bg-slateCard flex items-center justify-center overflow-hidden">
              {x.photo_url ? <img src={x.photo_url} alt={x.full_name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" /> : <span className="font-serif text-5xl text-gold/80">{x.full_name[0]}</span>}
            </div>
            <div className="p-6 space-y-1">
              <h2 className="font-serif text-2xl text-ivory group-hover:text-gold transition-colors">{x.full_name}</h2>
              {x.subject && <p className="font-mono text-xs text-gold">{x.subject}</p>}
              <p className="text-muted text-sm line-clamp-3">{x.bio}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

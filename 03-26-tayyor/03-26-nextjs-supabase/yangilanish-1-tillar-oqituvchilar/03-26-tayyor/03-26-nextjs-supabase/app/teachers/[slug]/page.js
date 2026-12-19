'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import { useArchive } from '@/components/ArchiveProvider';
import { useLang } from '@/lib/i18n';

export default function TeacherProfilePage() {
  const { slug } = useParams();
  const { teachers } = useArchive();
  const { t } = useLang();
  const x = teachers.find((v) => v.slug === slug);
  if (!x) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="font-serif text-3xl text-ivory">{t('notFound')}</h1>
        <Link href="/teachers" className="font-mono text-xs text-gold underline">{t('allTeachers')}</Link>
      </div>
    );
  }
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-8">
      <Link href="/teachers" className="font-mono text-xs text-gold hover:text-ivory">← {t('allTeachers')}</Link>
      <div className="bg-charcoal border border-ivory/10 rounded-3xl p-6 sm:p-10 flex flex-col sm:flex-row gap-6 items-start">
        <div className="w-32 h-32 rounded-2xl overflow-hidden bg-slateCard border border-gold/30 flex items-center justify-center shrink-0">
          {x.photo_url ? <img src={x.photo_url} alt={x.full_name} className="w-full h-full object-cover" /> : <span className="font-serif text-4xl text-gold">{x.full_name[0]}</span>}
        </div>
        <div className="space-y-2">
          <h1 className="font-serif text-4xl text-ivory">{x.full_name}</h1>
          {x.subject && <p className="font-mono text-xs text-gold">{t('subject')}: {x.subject}</p>}
          {x.experience && <p className="font-mono text-xs text-muted">{t('experience')}: {x.experience}</p>}
        </div>
      </div>
      {x.quote && <blockquote className="bg-charcoal border-l-4 border-gold rounded-r-2xl p-6"><p className="font-serif italic text-2xl text-ivory">“{x.quote}”</p></blockquote>}
      {x.bio && <section className="bg-charcoal border border-ivory/10 rounded-2xl p-6 space-y-2"><h2 className="font-serif text-2xl text-ivory">{t('about_t')}</h2><p className="text-ivory/80 leading-relaxed whitespace-pre-line">{x.bio}</p></section>}
    </div>
  );
}

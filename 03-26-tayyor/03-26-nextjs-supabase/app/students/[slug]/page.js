'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import { useArchive } from '@/components/ArchiveProvider';
import { useLang } from '@/lib/i18n';
import { ArrowLeft } from 'lucide-react';

export default function StudentProfilePage() {
  const { slug } = useParams();
  const { t } = useLang();
  const { students } = useArchive();
  const student = students.find((s) => s.slug === slug);

  if (!student) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="font-serif text-3xl text-ivory">{t('notFound')}</h1>
        <Link href="/students" className="inline-block font-mono text-xs text-gold underline">{t('back')}</Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      <Link href="/students" className="inline-flex items-center gap-2 font-mono text-xs text-gold hover:text-ivory">
        <ArrowLeft className="w-4 h-4" />
        <span>{t('allStudents')}</span>
      </Link>

      <div className="bg-charcoal border border-ivory/10 rounded-3xl p-6 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center gap-6">
        <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden bg-slateCard border border-gold/30 flex items-center justify-center shrink-0">
          {student.avatar_url ? (
            <img src={student.avatar_url} alt={student.full_name} className="w-full h-full object-cover" />
          ) : (
            <span className="font-serif text-3xl text-gold">
              {student.full_name.split(' ').map((w) => w[0]).slice(0, 2).join('')}
            </span>
          )}
        </div>
        <div>
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-gold">{student.role}</span>
          <h1 className="font-serif text-4xl sm:text-5xl text-ivory uppercase mt-1">{student.full_name}</h1>
          <p className="text-muted mt-2 text-base">{student.short_bio}</p>
        </div>
      </div>

      {student.quote && (
        <blockquote className="bg-charcoal border-l-4 border-gold rounded-r-2xl p-6 sm:p-8">
          <p className="font-serif italic text-2xl text-ivory">"{student.quote}"</p>
          <footer className="font-mono text-xs text-gold mt-3">— {student.full_name}</footer>
        </blockquote>
      )}

      <div className="grid md:grid-cols-12 gap-8">
        <div className="md:col-span-7 space-y-6">
          <section className="bg-charcoal border border-ivory/10 rounded-2xl p-6 space-y-3">
            <h2 className="font-serif text-2xl text-ivory">{t('meAbout')}</h2>
            {(student.about_me || []).map((p, i) => (
              <p key={i} className="text-ivory/80 text-[15px] leading-relaxed">{p}</p>
            ))}
          </section>

          {student.personal_memories?.length > 0 && (
            <section className="bg-charcoal border border-ivory/10 rounded-2xl p-6 space-y-3">
              <h2 className="font-serif text-2xl text-ivory">{t('personalMem')}</h2>
              <ul className="space-y-2 text-sm text-ivory/80">
                {student.personal_memories.map((m, i) => <li key={i}>◈ {m}</li>)}
              </ul>
            </section>
          )}

          {student.achievements?.length > 0 && (
            <section className="bg-charcoal border border-ivory/10 rounded-2xl p-6 space-y-3">
              <h2 className="font-serif text-2xl text-ivory">{t('achievements')}</h2>
              <ul className="space-y-2 text-sm text-ivory/80">
                {student.achievements.map((a, i) => <li key={i}>✦ {a}</li>)}
              </ul>
            </section>
          )}

          {student.gallery?.length > 0 && (
            <section className="bg-charcoal border border-ivory/10 rounded-2xl p-6 space-y-4">
              <h2 className="font-serif text-2xl text-ivory">{t('personalGal')}</h2>
              <div className="grid grid-cols-2 gap-3">
                {student.gallery.map((url, i) => (
                  <img key={i} src={url} alt="" className="rounded-xl w-full h-40 object-cover border border-ivory/10" />
                ))}
              </div>
            </section>
          )}
        </div>

        <div className="md:col-span-5 space-y-6">
          <section className="bg-charcoal border border-ivory/10 rounded-2xl p-6 space-y-3">
            <h3 className="font-serif text-xl text-ivory">{t('myInterests')}</h3>
            <div className="flex flex-wrap gap-2">
              {(student.interests || []).map((item, i) => (
                <span key={i} className="px-3 py-1 rounded-full bg-obsidian border border-ivory/15 text-xs text-ivory/85">{item}</span>
              ))}
            </div>
          </section>

          <section className="bg-charcoal border border-ivory/10 rounded-2xl p-6 space-y-3">
            <h3 className="font-serif text-xl text-ivory">{t('myTech')}</h3>
            <div className="flex flex-wrap gap-2">
              {(student.skills || []).map((sk, i) => (
                <span key={i} className="px-3 py-1 rounded-lg bg-gold/10 border border-gold/30 font-mono text-xs text-gold">{sk}</span>
              ))}
            </div>
          </section>

          <section className="bg-charcoal border border-ivory/10 rounded-2xl p-6 space-y-3">
            <h3 className="font-serif text-xl text-ivory">{t('myGoals')}</h3>
            <ul className="space-y-2 text-sm text-ivory/80">
              {(student.goals || []).map((g, i) => <li key={i}>→ {g}</li>)}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}

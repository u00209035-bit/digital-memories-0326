'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { useArchive } from '@/components/ArchiveProvider';
import { useBookNav } from '@/components/BookTransition';
import { BookOpen, ArrowUpRight, Users, Sparkles } from 'lucide-react';

export default function HomePage() {
  const { students, memories, settings } = useArchive();
  const { navigateWithBook } = useBookNav();

  const recentMemories = memories.slice(0, 3);
  const previewStudents = students.slice(0, 4);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-20">
      {/* Hero */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="space-y-8"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-4 max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-gold">03/26 · Digital Memories</span>
            <h1 className="font-serif text-6xl sm:text-8xl font-semibold tracking-tight text-ivory leading-none">
              {settings.group_name || '03/26'}
            </h1>
            <p className="font-serif italic text-2xl sm:text-3xl text-gold">
              {settings.hero_text || 'We came as strangers. We became a story.'}
            </p>
            <p className="text-muted text-base sm:text-lg leading-relaxed">
              {settings.hero_description}
            </p>
          </div>

          <div className="flex flex-col sm:items-end gap-3">
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-charcoal border border-ivory/10">
              <Users className="w-4 h-4 text-gold" />
              <span className="font-mono text-xs text-ivory">{students.length} nafar o‘quvchi</span>
            </div>
            <button
              onClick={() => navigateWithBook('/students', 'O‘quvchilar')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-ivory text-obsidian font-mono text-xs uppercase tracking-wider font-semibold hover:bg-gold transition-colors"
            >
              <BookOpen className="w-4 h-4" />
              <span>O‘quvchilar sahifasiga o‘tish</span>
            </button>
          </div>
        </div>

        {/* Large Group Photo Frame */}
        <div className="rounded-2xl overflow-hidden border border-ivory/10 bg-charcoal aspect-[16/9] max-h-[480px] w-full flex items-center justify-center relative">
          {settings.hero_image_url ? (
            <img
              src={settings.hero_image_url}
              alt="03/26 Group"
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="text-center p-8 space-y-2">
              <Sparkles className="w-8 h-8 text-gold/60 mx-auto" />
              <p className="font-serif text-2xl text-ivory/80">Umumiy guruh surati</p>
              <p className="font-mono text-xs text-muted">Admin panel orqali haqiqiy guruh rasmini yuklang</p>
            </div>
          )}
        </div>
      </motion.section>

      {/* Students Preview */}
      <section className="space-y-6">
        <div className="flex items-end justify-between border-b border-ivory/10 pb-4">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-gold">O‘quvchilar</span>
            <h2 className="font-serif text-3xl text-ivory mt-1">Guruh a’zolari</h2>
          </div>
          <button
            onClick={() => navigateWithBook('/students', 'O‘quvchilar')}
            className="font-mono text-xs text-gold hover:underline"
          >
            Barchasini ko‘rish →
          </button>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {previewStudents.map((s) => (
            <button
              key={s.id}
              onClick={() => navigateWithBook(`/students/${s.slug}`, s.full_name)}
              className="text-left bg-charcoal border border-ivory/10 rounded-2xl p-5 hover:border-gold/50 transition-all group"
            >
              <div className="w-14 h-14 rounded-xl overflow-hidden bg-slateCard border border-ivory/10 mb-4 flex items-center justify-center">
                {s.avatar_url ? (
                  <img src={s.avatar_url} alt={s.full_name} className="w-full h-full object-cover" />
                ) : (
                  <span className="font-serif text-xl text-gold">
                    {s.full_name.split(' ').map((w) => w[0]).slice(0, 2).join('')}
                  </span>
                )}
              </div>
              <h3 className="font-serif text-xl text-ivory group-hover:text-gold transition-colors">{s.full_name}</h3>
              <p className="text-muted text-xs mt-1.5 line-clamp-2">{s.short_bio}</p>
              <div className="mt-4 inline-flex items-center gap-1 font-mono text-[11px] text-gold">
                <span>Profil</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Recent Memories */}
      <section className="space-y-6">
        <div className="flex items-end justify-between border-b border-ivory/10 pb-4">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-gold">Arxiv</span>
            <h2 className="font-serif text-3xl text-ivory mt-1">So‘nggi xotiralar</h2>
          </div>
          <Link href="/memories" className="font-mono text-xs text-gold hover:underline">
            Barcha xotiralar →
          </Link>
        </div>

        {recentMemories.length === 0 ? (
          <div className="bg-charcoal border border-ivory/10 rounded-2xl p-8 text-center text-muted text-sm">
            Hozircha xotiralar qo‘shilmagan. Admin paneldan birinchi xotirani qo‘shing.
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-6">
            {recentMemories.map((m) => (
              <div key={m.id} className="bg-charcoal border border-ivory/10 rounded-2xl overflow-hidden hover:border-gold/40 transition-all">
                {m.image_url && (
                  <div className="aspect-[4/3] bg-obsidian overflow-hidden">
                    {m.media_type === 'video' ? <video src={m.image_url} controls className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" /> : <img src={m.image_url} alt={m.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />}
                  </div>
                )}
                <div className="p-5 space-y-2">
                  <div className="font-mono text-[11px] text-gold">{m.category} · {m.date}</div>
                  <h3 className="font-serif text-xl text-ivory">{m.title}</h3>
                  <p className="text-muted text-sm line-clamp-2">{m.description}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

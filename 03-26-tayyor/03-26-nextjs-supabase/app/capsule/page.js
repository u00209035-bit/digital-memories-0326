'use client';

import { useState } from 'react';
import { useArchive } from '@/components/ArchiveProvider';
import { createClient } from '@/lib/supabase-client';

export default function CapsuleGuestbookPage() {
  const { guestbook, capsules, memories } = useArchive();
  const [gbAuthor, setGbAuthor] = useState('');
  const [gbMsg, setGbMsg] = useState('');
  const [capAuthor, setCapAuthor] = useState('');
  const [capYear, setCapYear] = useState('2030');
  const [capMsg, setCapMsg] = useState('');
  const [randIdx, setRandIdx] = useState(0);

  const submitGuestbook = async (e) => {
    e.preventDefault();
    const supabase = createClient();
    const { error } = await supabase.from('guestbook').insert([{ name: gbAuthor.trim(), message: gbMsg.trim() }]);
    if (error) return alert('Xabar yuborilmadi: 2–40 belgili ism, 2–500 belgili xabar yozing yoki birozdan keyin urinib ko‘ring.');
    setGbAuthor('');
    setGbMsg('');
  };

  const submitCapsule = async (e) => {
    e.preventDefault();
    const supabase = createClient();
    await supabase.from('time_capsules').insert([{ author: capAuthor, unlock_year: capYear, message: capMsg }]);
    setCapAuthor('');
    setCapMsg('');
  };

  const randomMem = memories[randIdx % Math.max(1, memories.length)];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-12">
      {randomMem && (
        <section className="bg-charcoal border border-gold/25 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="font-mono text-xs text-gold">Random Memory</span>
            <h2 className="font-serif text-2xl text-ivory mt-1">{randomMem.title}</h2>
            <p className="text-muted text-sm mt-1">{randomMem.description}</p>
          </div>
          <button
            onClick={() => setRandIdx((i) => i + 1)}
            className="px-4 py-2 rounded-full border border-gold text-gold font-mono text-xs shrink-0"
          >
            Boshqa xotira
          </button>
        </section>
      )}

      <div className="grid md:grid-cols-2 gap-8">
        <section className="bg-charcoal border border-ivory/10 rounded-2xl p-6 space-y-4">
          <h2 className="font-serif text-2xl text-ivory">Time Capsule</h2>
          <form onSubmit={submitCapsule} className="space-y-3">
            <input value={capAuthor} onChange={(e) => setCapAuthor(e.target.value)} required placeholder="Ismingiz" className="w-full bg-obsidian border border-ivory/15 rounded-xl px-4 py-2.5 text-sm text-ivory" />
            <select value={capYear} onChange={(e) => setCapYear(e.target.value)} className="w-full bg-obsidian border border-ivory/15 rounded-xl px-4 py-2.5 text-sm text-ivory">
              <option value="2030">2030</option>
              <option value="2028">2028</option>
              <option value="2035">2035</option>
            </select>
            <textarea value={capMsg} onChange={(e) => setCapMsg(e.target.value)} required rows={3} placeholder="Kelajakdagi o'zingizga xat..." className="w-full bg-obsidian border border-ivory/15 rounded-xl px-4 py-2.5 text-sm text-ivory" />
            <button type="submit" className="px-5 py-2 rounded-full bg-gold text-obsidian font-mono text-xs font-semibold">Muhrlash</button>
          </form>
          <div className="space-y-2 pt-3 border-t border-ivory/10">
            {capsules.map((c) => (
              <div key={c.id} className="bg-obsidian rounded-xl p-3 text-xs text-muted">
                <span className="text-gold font-mono">{c.author} → {c.unlock_year}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-charcoal border border-ivory/10 rounded-2xl p-6 space-y-4">
          <h2 className="font-serif text-2xl text-ivory">Guestbook</h2>
          <form onSubmit={submitGuestbook} className="space-y-3">
            <input value={gbAuthor} onChange={(e) => setGbAuthor(e.target.value)} required placeholder="Ismingiz" className="w-full bg-obsidian border border-ivory/15 rounded-xl px-4 py-2.5 text-sm text-ivory" />
            <textarea value={gbMsg} onChange={(e) => setGbMsg(e.target.value)} required rows={3} placeholder="Tilak yoki fikr..." className="w-full bg-obsidian border border-ivory/15 rounded-xl px-4 py-2.5 text-sm text-ivory" />
            <button type="submit" className="px-5 py-2 rounded-full border border-gold text-gold font-mono text-xs">Yuborish</button>
          </form>
          <div className="space-y-2 pt-3 border-t border-ivory/10 max-h-60 overflow-y-auto">
            {guestbook.map((g) => (
              <div key={g.id} className="bg-obsidian rounded-xl p-3">
                <div className="font-mono text-[11px] text-gold">{g.author}</div>
                <p className="text-sm text-ivory/80 mt-1">{g.message}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

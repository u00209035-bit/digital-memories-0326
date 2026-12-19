'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase-client';
import { useArchive } from '@/components/ArchiveProvider';
import { useLang } from '@/lib/i18n';
import ImageUploader from '@/components/ImageUploader';

// [ustun, yorliq, turi]
const TABS = {
  students: { title: 'name', fields: [['name', 'Ism familiya'], ['bio', 'Ma’lumot', 'area'], ['photo_url', 'Profil rasmi', 'file'], ['interests', 'Qiziqishlar (vergul bilan)', 'list'], ['skills', 'Ko‘nikmalar (vergul bilan)', 'list'], ['goals', 'Maqsadlar (vergul bilan)', 'list'], ['quote', 'Iqtibos']] },
  memories: { title: 'title', fields: [['title', 'Sarlavha'], ['description', 'Tavsif', 'area'], ['category', 'Kategoriya', 'cat'], ['media_url', 'Rasm yoki video', 'file']] },
  timeline: { title: 'title', fields: [['title', 'Sarlavha'], ['phase', 'Bosqich'], ['event_date', 'Sana', 'date'], ['description', 'Tavsif', 'area'], ['photo_url', 'Rasm', 'file']] },
  teachers: { title: 'full_name', fields: [['full_name', 'F.I.Sh.'], ['photo_url', 'Rasm', 'file'], ['subject', 'Fan'], ['experience', 'Tajriba'], ['bio', 'Biografiya', 'area'], ['quote', 'Iqtibos'], ['sort_order', 'Tartib raqami', 'num'], ['published', 'Saytda ko‘rsatilsin', 'bool']] },
  guestbook: { title: 'name', fields: [] },
  settings: { fields: [['hero_text', 'Hero matni'], ['hero_image_url', 'Guruh rasmi', 'file']] },
};
const CATS = ['First Days', 'Classroom', 'Events', 'Funny Moments', 'Celebrations', 'Unforgettable Days'];
const slugify = (t) => (t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'talaba') + '-' + Date.now().toString(36).slice(-4);
const input = 'w-full bg-obsidian border border-ivory/15 rounded-xl px-4 py-2.5 text-sm text-ivory';

export default function AdminDashboardPage() {
  const router = useRouter();
  const { t: tr } = useLang();
  const data = useArchive();
  const [tab, setTab] = useState('students');
  const [form, setForm] = useState({});
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);
  const supabase = createClient();
  const { fields, title } = TABS[tab];
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const done = async ({ data: rows, error }, ok) => {
    setBusy(false);
    if (error || !rows?.length) return setMsg(tr('Xato: ') + (error?.message || tr('ruxsat yo‘q yoki yozuv topilmadi')));
    setForm({});
    setMsg(ok);
    await data.syncAllFromDatabase();
  };

  const save = async (e) => {
    e.preventDefault();
    setBusy(true);
    const row = {};
    for (const [k, , type] of fields) {
      const v = form[k] ?? (tab === 'settings' ? data.settings[k] : '');
      if (type === 'list') row[k] = String(v).split(',').map((x) => x.trim()).filter(Boolean);
      else if (type === 'num') row[k] = Number(v) || 0;
      else if (type === 'bool') row[k] = form[k] ?? true;
      else row[k] = type === 'cat' ? v || 'Classroom' : v || null;
    }
    if (tab === 'memories') row.media_type = form.media_type || 'image';
    let q;
    if (tab === 'settings') q = supabase.from('site_settings').update(row).eq('id', 1);
    else if (form.id) q = supabase.from(tab).update(row).eq('id', form.id);
    else q = supabase.from(tab).insert(tab === 'students' ? { ...row, slug: slugify(row.name || '') } : tab === 'teachers' ? { ...row, slug: slugify(row.full_name || '') } : row);
    await done(await q.select(), tr('Saqlandi.'));
  };

  const remove = async (id) => {
    if (!window.confirm(tr('Rostdan ham o‘chirilsinmi?'))) return;
    await done(await supabase.from(tab).delete().eq('id', id).select(), tr('O‘chirildi.'));
  };

  const edit = (item) => {
    const next = { id: item.id, media_type: item.media_type };
    for (const [k, , type] of fields) next[k] = type === 'bool' ? item[k] !== false : type === 'list' ? (item[k] || []).join(', ') : k === 'name' ? item.full_name : k === 'bio' ? item.short_bio : k === 'photo_url' && tab === 'students' ? item.avatar_url : k === 'media_url' ? item.image_url : item[k] || '';
    setForm(next);
  };

  const logout = async () => {
    await supabase.auth.signOut();
    router.push('/admin/login');
    router.refresh();
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="flex justify-between items-center border-b border-ivory/10 pb-5">
        <h1 className="font-serif text-3xl text-ivory">{tr('03/26 Boshqaruv Paneli')}</h1>
        <button onClick={logout} className="px-4 py-2 rounded-full border border-ivory/20 font-mono text-xs text-muted">{tr('Chiqish')}</button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {['students', 'memories', 'timeline', 'guestbook'].map((t) => (
          <div key={t} className="bg-charcoal border border-ivory/10 rounded-xl p-4">
            <div className="font-serif text-3xl text-gold">{data[t].length}</div>
            <div className="font-mono text-xs text-muted uppercase">{t}</div>
          </div>
        ))}
      </div>

      {msg && <div className="bg-gold/15 border border-gold/40 text-gold px-4 py-3 rounded-xl text-xs font-mono">{msg}</div>}

      <div className="flex flex-wrap gap-2">
        {Object.keys(TABS).map((t) => (
          <button key={t} onClick={() => { setTab(t); setForm({}); setMsg(''); }} className={`px-4 py-2 rounded-full font-mono text-xs uppercase ${tab === t ? 'bg-ivory text-obsidian font-semibold' : 'bg-charcoal text-muted border border-ivory/10'}`}>{tr(t)}</button>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {fields.length > 0 && (
          <form onSubmit={save} className="bg-charcoal border border-ivory/10 rounded-2xl p-6 space-y-4 self-start">
            {fields.map(([k, label, type]) => {
              const value = form[k] ?? (tab === 'settings' ? data.settings[k] || '' : '');
              if (type === 'file') return <ImageUploader key={tab + k} folder={tab === 'settings' ? 'students' : tab} label={tr(label)} currentUrl={value} onUploaded={(url, kind) => { set(k, url); if (tab === 'memories') set('media_type', kind); }} />;
              if (type === 'bool') return <label key={k} className="flex items-center gap-2 text-sm text-ivory"><input type="checkbox" checked={form[k] ?? true} onChange={(e) => set(k, e.target.checked)} />{tr(label)}</label>;
              if (type === 'cat') return <select key={k} value={value || 'Classroom'} onChange={(e) => set(k, e.target.value)} className={input}>{CATS.map((c) => <option key={c} value={c}>{tr('cat:' + c)}</option>)}</select>;
              const Tag = type === 'area' ? 'textarea' : 'input';
              return <Tag key={tab + k} type={type === 'date' ? 'date' : type === 'num' ? 'number' : undefined} required={k === 'name' || k === 'title' || k === 'event_date'} aria-label={tr(label)} placeholder={tr(label)} value={value} onChange={(e) => set(k, e.target.value)} className={input} />;
            })}
            <button disabled={busy} className="w-full py-2.5 rounded-full bg-gold text-obsidian font-mono text-xs font-semibold uppercase">{form.id ? tr('Yangilash') : tr('Saqlash')}</button>
            {form.id && <button type="button" onClick={() => setForm({})} className="w-full text-xs text-muted">{tr('Bekor qilish')}</button>}
          </form>
        )}
        {tab !== 'settings' && (
          <div className="space-y-3">
            {data[tab].map((item) => (
              <div key={item.id} className="bg-charcoal border border-ivory/10 rounded-xl p-4 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="font-serif text-lg text-ivory">{item.full_name || item[title] || item.author}{item.published === false && <span className="ml-2 font-mono text-[10px] text-muted">{tr('(yashirin)')}</span>}</div>
                  {tab === 'guestbook' && <p className="text-sm text-muted break-words">{item.message}</p>}
                </div>
                <div className="flex gap-2 shrink-0">
                  {fields.length > 0 && <button onClick={() => edit(item)} className="px-3 py-1 rounded-lg border border-gold/40 text-xs text-gold">{tr('Tahrirlash')}</button>}
                  <button onClick={() => remove(item.id)} className="px-3 py-1 rounded-lg border border-red-500/30 text-xs text-red-400">{tr('O‘chirish')}</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

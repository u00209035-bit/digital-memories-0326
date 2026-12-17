// Baza ustunlari -> sayt maydonlari
export const list = (v) => {
  if (Array.isArray(v)) return v;
  if (!v) return [];
  try { const j = JSON.parse(v); if (Array.isArray(j)) return j; } catch {}
  return String(v).split(',').map((x) => x.trim()).filter(Boolean);
};
export const student = (r) => ({ ...r, full_name: r.name || '', avatar_url: r.photo_url, short_bio: r.bio || '',
  about_me: r.bio ? [r.bio] : [], interests: list(r.interests), skills: list(r.skills), goals: list(r.goals), role: '03/26 · PERSONAL PROFILE' });
export const memory = (r) => ({ ...r, image_url: r.media_url, date: (r.created_at || '').slice(0, 10) });
export const event = (r) => ({ ...r, date: r.event_date });
export const guest = (r) => ({ ...r, author: r.name });

'use client';
import X from './extra.json';
import { createContext, useContext, useEffect, useState } from 'react';

const D = {
  uz: { home: 'Bosh sahifa', students: 'O‘quvchilar', teachers: 'O‘qituvchilar', memories: 'Xotiralar', timeline: 'Timeline', about: 'Biz haqimizda', capsule: 'Kapsula va Mehmonlar kitobi',
    all: 'Barchasi', featured: 'Tanlanganlar', open: 'Profilga kirish', notFound: 'Profil topilmadi', back: 'Orqaga', allTeachers: 'Barcha o‘qituvchilar', allStudents: 'Barcha o‘quvchilar',
    subject: 'Fan', experience: 'Tajriba', about_t: 'Haqida', gallery: 'Galereya', search: 'Qidirish...', noTeachers: 'Hozircha o‘qituvchilar qo‘shilmagan.' },
  ru: { home: 'Главная', students: 'Ученики', teachers: 'Учителя', memories: 'Воспоминания', timeline: 'Хронология', about: 'О нас', capsule: 'Капсула и гостевая книга',
    all: 'Все', featured: 'Избранные', open: 'Открыть профиль', notFound: 'Профиль не найден', back: 'Назад', allTeachers: 'Все учителя', allStudents: 'Все ученики',
    subject: 'Предмет', experience: 'Опыт', about_t: 'О себе', gallery: 'Галерея', search: 'Поиск...', noTeachers: 'Учителя пока не добавлены.' },
  en: { home: 'Home', students: 'Students', teachers: 'Teachers', memories: 'Memories', timeline: 'Timeline', about: 'About', capsule: 'Capsule & Guestbook',
    all: 'All', featured: 'Featured', open: 'View profile', notFound: 'Profile not found', back: 'Back', allTeachers: 'All teachers', allStudents: 'All students',
    subject: 'Subject', experience: 'Experience', about_t: 'About', gallery: 'Gallery', search: 'Search...', noTeachers: 'No teachers added yet.' },
};
const Ctx = createContext({ lang: 'uz', setLang: () => {}, t: (k) => k });

export function LangProvider({ children }) {
  const [lang, setLangState] = useState('uz');
  useEffect(() => {
    try { const v = localStorage.getItem('lang'); if (D[v]) setLangState(v); } catch {}
  }, []);
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  const setLang = (v) => { setLangState(v); try { localStorage.setItem('lang', v); } catch {} };
  const i = { uz: 0, ru: 1, en: 2 }[lang];
  const t = (k) => (X[k] ? X[k][i] : D[lang][k] ?? D.uz[k] ?? k);
  return <Ctx.Provider value={{ lang, setLang, t }}>{children}</Ctx.Provider>;
}
export const useLang = () => useContext(Ctx);

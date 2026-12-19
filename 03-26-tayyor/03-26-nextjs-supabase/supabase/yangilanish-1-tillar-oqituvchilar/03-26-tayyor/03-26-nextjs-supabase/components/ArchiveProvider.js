'use client';

import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import * as map from '@/lib/map';
import { createClient } from '@/lib/supabase-client';

const ArchiveContext = createContext(null);

export function ArchiveProvider({ children, initialData }) {
  const [students, setStudents] = useState(initialData?.students || []);
  const [teachers, setTeachers] = useState([]);
  const [memories, setMemories] = useState(initialData?.memories || []);
  const [timeline, setTimeline] = useState(initialData?.timeline || []);
  const [settings, setSettings] = useState(initialData?.settings || {
    group_name: '03/26',
    motto: 'One group. Different stories. Endless memories.',
    hero_text: 'We came as strangers. We became a story.',
    hero_description: 'Guruhdagi o‘quvchilarning shaxsiy hikoyalari, suratlari va birgalikdagi xotiralarini jamlovchi raqamli arxiv.',
    hero_image_url: null,
    location: 'Toshkent, O‘zbekiston',
    mentors: 'Guruh ustozlari va mentorlari',
    values_list: ['Samimiylik', 'O‘zaro hurmat', 'Doimiy rivojlanish', 'Kreativlik'],
  });
  const [guestbook, setGuestbook] = useState(initialData?.guestbook || []);
  const [capsules, setCapsules] = useState(initialData?.capsules || []);
  const [realtimeStatus, setRealtimeStatus] = useState('connecting');

  const syncAllFromDatabase = useCallback(async () => {
    const supabase = createClient();
    const [stuRes, memRes, tlRes, setRes, gbRes, capRes, teaRes] = await Promise.all([
      supabase.from('students').select('*').order('created_at', { ascending: true }),
      supabase.from('memories').select('*').order('created_at', { ascending: false }),
      supabase.from('timeline').select('*').order('event_date', { ascending: true }),
      supabase.from('site_settings').select('*').eq('id', 1).maybeSingle(),
      supabase.from('guestbook').select('*').order('created_at', { ascending: false }),
      supabase.from('time_capsules').select('*').order('created_at', { ascending: false }),
      supabase.from('teachers').select('*').order('sort_order', { ascending: true }).order('created_at', { ascending: true }),
    ]);
    if (teaRes.data) setTeachers(teaRes.data);

    if (stuRes.data) setStudents(stuRes.data.map(map.student));
    if (memRes.data) setMemories(memRes.data.map(map.memory));
    if (tlRes.data) setTimeline(tlRes.data.map(map.event));
    if (setRes.data) setSettings(setRes.data);
    if (gbRes.data) setGuestbook(gbRes.data.map(map.guest));
    if (capRes.data) setCapsules(capRes.data);
  }, []);

  useEffect(() => {
    const supabase = createClient();
    syncAllFromDatabase();

    const channel = supabase
      .channel('archive-0326-realtime')
      .on('postgres_changes', { event: '*', schema: 'public' }, () => syncAllFromDatabase())
      .subscribe((status) => {
        if (status === 'SUBSCRIBED') {
          setRealtimeStatus('live');
        } else if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') {
          setRealtimeStatus('reconnecting');
        }
      });

    const handleOnline = () => {
      syncAllFromDatabase();
    };
    window.addEventListener('online', handleOnline);

    return () => {
      window.removeEventListener('online', handleOnline);
      supabase.removeChannel(channel);
    };
  }, [syncAllFromDatabase]);

  return (
    <ArchiveContext.Provider value={{
      students, teachers, memories, timeline, settings, guestbook, capsules, realtimeStatus, syncAllFromDatabase
    }}>
      {children}
    </ArchiveContext.Provider>
  );
}

export function useArchive() {
  return useContext(ArchiveContext);
}

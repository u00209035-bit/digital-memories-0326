'use client';

import { useLang } from '@/lib/i18n';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase-client';

export default function AdminLoginPage() {
  const { t } = useLang();
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    const supabase = createClient();

    const { error: authError } = await supabase.auth.signInWithPassword({ email, password });
    if (authError) {
      setError(t('badLogin'));
      setLoading(false);
      return;
    }

    router.push('/admin/dashboard');
    router.refresh();
  };

  return (
    <div className="max-w-md mx-auto px-4 py-20">
      <div className="bg-charcoal border border-ivory/10 rounded-3xl p-8 space-y-6">
        <div>
          <span className="font-mono text-xs text-gold uppercase tracking-widest">{t('authTitle')}</span>
          <h1 className="font-serif text-3xl text-ivory mt-1">{t('loginTitle')}</h1>
          <p className="text-xs text-muted mt-1">{t('loginHint')}</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={t('adminEmail')}
            className="w-full bg-obsidian border border-ivory/15 rounded-xl px-4 py-3 text-sm text-ivory"
          />
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder={t('password')}
            className="w-full bg-obsidian border border-ivory/15 rounded-xl px-4 py-3 text-sm text-ivory"
          />
          {error && <p className="text-xs text-red-400">{error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-full bg-ivory text-obsidian font-mono text-xs uppercase font-semibold hover:bg-gold transition-colors"
          >
            {loading ? t('checking') : t('login')}
          </button>
        </form>
      </div>
    </div>
  );
}

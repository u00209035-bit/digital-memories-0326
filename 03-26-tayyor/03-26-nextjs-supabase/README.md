# 03/26 — Digital Memories (Next.js + Supabase Realtime + Netlify)

## 1. Supabase Sozlash
1. Supabase loyihangizda **SQL Editor** ga kiring va `supabase/schema.sql` faylini to‘liq ishga tushiring.
2. **Authentication → Users** bo‘limidan admin foydalanuvchi yarating (email + parol).
3. Ushbu foydalanuvchini `admin_users` jadvaliga qo‘shing:
   ```sql
   insert into public.admin_users (email, role) values ('admin-email@example.com', 'admin');
   ```
4. **Authentication → URL Configuration** bo‘limida Netlify domeningizni (`https://your-site.netlify.app/**`) Redirect URLs ro‘yxatiga qo‘shing.

## 2. Netlify'ga Deploy Qilish
1. Loyihani GitHub'ga yuklang va Netlify'da **Import from Git** qiling.
2. **Environment variables** bo‘limiga `.env.example` dagi qiymatlarni kiriting:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `NEXT_PUBLIC_SITE_URL`
3. Deploy tugmasini bosing. Barcha o‘zgarishlar Supabase Realtime orqali barcha qurilmalarda avtomatik yangilanadi.

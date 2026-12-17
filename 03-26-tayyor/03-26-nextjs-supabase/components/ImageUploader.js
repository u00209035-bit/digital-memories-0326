'use client';

import { useState, useRef } from 'react';
import { createClient } from '@/lib/supabase-client';
import { Upload, CheckCircle2, Loader2 } from 'lucide-react';

export default function ImageUploader({ folder = 'uploads', currentUrl = '', onUploaded, label = 'Rasm yuklash' }) {
  const [dragging, setDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState('');
  const inputRef = useRef(null);

  const handleFile = async (file) => {
    if (!file) return;
    if (!/^(image\/(jpeg|png|webp|gif)|video\/(mp4|webm))$/.test(file.type) || file.size > 50 * 1024 * 1024) {
      setError('JPG, PNG, WEBP, GIF, MP4 yoki WEBM, 50 MB gacha.');
      return;
    }
    setError('');
    setUploading(true);
    setProgress(25);

    try {
      const supabase = createClient();
      const ext = file.name.split('.').pop();
      const filePath = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;

      setProgress(55);
      const { error: uploadError } = await supabase.storage
        .from('memories')
        .upload(filePath, file, { cacheControl: '3600', upsert: false });

      if (uploadError) throw uploadError;

      setProgress(85);
      const { data } = supabase.storage.from('memories').getPublicUrl(filePath);
      setProgress(100);
      if (onUploaded) onUploaded(data.publicUrl, file.type.startsWith('video/') ? 'video' : 'image');
    } catch (err) {
      setError(err.message || 'Rasm yuklashda xatolik yuz berdi.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-2">
      <label className="font-mono text-[11px] uppercase tracking-wider text-muted block">{label}</label>
      <div
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          handleFile(e.dataTransfer.files?.[0]);
        }}
        onClick={() => inputRef.current?.click()}
        className={`cursor-pointer rounded-xl border border-dashed p-5 text-center transition-colors ${
          dragging ? 'border-gold bg-gold/10' : 'border-ivory/20 bg-obsidian hover:border-gold/50'
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/*,video/mp4,video/webm"
          className="hidden"
          onChange={(e) => handleFile(e.target.files?.[0])}
        />
        {uploading ? (
          <div className="space-y-2">
            <Loader2 className="w-5 h-5 text-gold animate-spin mx-auto" />
            <div className="text-xs text-ivory/80">Yuklanmoqda... {progress}%</div>
            <div className="w-full h-1.5 bg-charcoal rounded-full overflow-hidden">
              <div className="h-full bg-gold transition-all duration-300" style={{ width: `${progress}%` }} />
            </div>
          </div>
        ) : currentUrl ? (
          <div className="flex items-center justify-center gap-3 text-xs text-gold">
            <CheckCircle2 className="w-4 h-4" />
            <span>Rasm yuklangan (almashtirish uchun bosing)</span>
          </div>
        ) : (
          <div className="space-y-1">
            <Upload className="w-5 h-5 text-gold mx-auto" />
            <p className="text-xs text-ivory/80">Rasmni bu yerga tashlang yoki tanlang</p>
            <p className="font-mono text-[10px] text-muted">Kompyuter yoki telefondan · Supabase Storage</p>
          </div>
        )}
      </div>
      {error && <p className="text-xs text-red-400">{error}</p>}
    </div>
  );
}

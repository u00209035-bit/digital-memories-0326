'use client';

import { useLang } from '@/lib/i18n';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useState, createContext, useContext } from 'react';

const BookNavContext = createContext(null);

export function BookNavProvider({ children }) {
  const { t } = useLang();
  const router = useRouter();
  const [isOpening, setIsOpening] = useState(false);
  const [targetTitle, setTargetTitle] = useState('O‘quvchilar');

  const navigateWithBook = (href, title = 'O‘quvchilar') => {
    setTargetTitle(title);
    setIsOpening(true);
    setTimeout(() => {
      router.push(href);
    }, 380);
    setTimeout(() => {
      setIsOpening(false);
    }, 760);
  };

  return (
    <BookNavContext.Provider value={{ navigateWithBook }}>
      {children}
      <AnimatePresence>
        {isOpening && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/85 backdrop-blur-md p-4"
            style={{ perspective: 1800 }}
          >
            <div className="relative w-full max-w-2xl h-80 sm:h-96 flex">
              <div className="w-1/2 h-full bg-charcoal border border-ivory/15 rounded-l-xl p-6 flex flex-col justify-between shadow-2xl">
                <span className="font-mono text-[10px] tracking-[0.25em] text-gold uppercase">03/26 Archive</span>
                <p className="font-serif italic text-xl sm:text-2xl text-ivory/90">
                  "We came as strangers. We became a story."
                </p>
                <span className="font-mono text-[10px] text-muted">VOL. I</span>
              </div>

              <div className="w-1/2 h-full bg-slateCard border border-ivory/15 border-l-0 rounded-r-xl p-6 flex flex-col justify-center items-center text-center shadow-2xl">
                <span className="font-mono text-[10px] tracking-[0.25em] text-gold uppercase mb-2">{t('pageOpening')}</span>
                <h3 className="font-serif text-2xl sm:text-3xl text-ivory">{targetTitle}</h3>
              </div>

              <motion.div
                initial={{ rotateY: 0 }}
                animate={{ rotateY: -165 }}
                transition={{ duration: 0.65, ease: [0.645, 0.045, 0.355, 1] }}
                style={{ transformOrigin: 'left center', transformStyle: 'preserve-3d' }}
                className="absolute top-0 right-0 w-1/2 h-full bg-charcoal border border-gold/30 rounded-r-xl p-6 flex flex-col justify-between shadow-2xl"
              >
                <span className="font-mono text-[10px] text-gold tracking-widest">03/26</span>
                <div className="font-serif text-3xl text-ivory text-center">03/26</div>
                <span className="font-mono text-[10px] text-muted text-right">Digital Memories</span>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </BookNavContext.Provider>
  );
}

export function useBookNav() {
  return useContext(BookNavContext);
}

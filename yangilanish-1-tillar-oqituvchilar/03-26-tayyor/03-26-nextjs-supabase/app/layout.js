import './globals.css';
import { Inter, Playfair_Display, JetBrains_Mono } from 'next/font/google';
import { ArchiveProvider } from '@/components/ArchiveProvider';
import { BookNavProvider } from '@/components/BookTransition';
import Navbar from '@/components/Navbar';
import { LangProvider } from '@/lib/i18n';
import Footer from '@/components/Footer';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair' });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono' });

export const metadata = {
  title: '03/26 — Digital Memories',
  description: 'One group. Different stories. Endless memories.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="uz" className={`${inter.variable} ${playfair.variable} ${mono.variable}`}>
      <body className="font-sans min-h-screen flex flex-col bg-obsidian text-ivory selection:bg-gold/30">
        <LangProvider><ArchiveProvider>
          <BookNavProvider>
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </BookNavProvider>
        </ArchiveProvider></LangProvider>
      </body>
    </html>
  );
}

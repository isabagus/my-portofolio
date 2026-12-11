import type { Metadata } from 'next';
import { Atkinson_Hyperlegible_Next, Familjen_Grotesk, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { LanguageProvider } from '@/components/providers/language-provider';
import { Navbar } from '@/components/navigation/navbar';
import { Footer } from '@/components/layout/footer';

const familjenGrotesk = Familjen_Grotesk({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-display',
  display: 'swap',
});

const atkinsonBody = Atkinson_Hyperlegible_Next({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-body',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Portofolio Software Development ',
    template: '%s — Portofolio RPL',
  },
  description:
    'Portofolio mahasiswa S1 Rekayasa Perangkat Lunak yang membangun aplikasi web (Laravel, Next.js) dan memahami jaringan serta server (MikroTik, Proxmox, Docker, Nginx).',
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    alternateLocale: 'en_US',
    siteName: 'Portofolio ',
      title: 'Portofolio Software Development — Aplikasi Web & Jaringan',
    description: 'Aplikasi web, sistem pelaporan, prototipe lomba, serta server lab pribadi.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${familjenGrotesk.variable} ${atkinsonBody.variable} ${jetbrainsMono.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-[var(--faceplate)] text-[var(--tinta)]">
        <LanguageProvider>
          <a href="#main-content" className="skip-link">
            Lewati ke konten utama
          </a>
          <Navbar />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}

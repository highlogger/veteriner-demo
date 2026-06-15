import type { Metadata } from 'next';
import { Inter, Playfair_Display, Outfit } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { ScrollToTop } from '@/components/ui/ScrollToTop';
import { KVKKBanner } from '@/components/ui/KVKKBanner';

// Clash Display yüklü değilse Outfit fallback olarak kullanılır
// Clash Display'i https://www.fontshare.com/fonts/clash-display adresinden indirip
// public/fonts/ klasörüne koyduğunuzda aşağıdaki import'u aktif edin:
// import localFont from 'next/font/local';
// const clashDisplay = localFont({ src: [{ path: '../public/fonts/ClashDisplay-Variable.woff2' }], variable: '--font-clash', display: 'swap' });

const clashDisplay = Outfit({ subsets: ['latin', 'latin-ext'], variable: '--font-clash', display: 'swap' });
const inter = Inter({ subsets: ['latin', 'latin-ext'], variable: '--font-inter', display: 'swap' });
const playfair = Playfair_Display({ subsets: ['latin', 'latin-ext'], variable: '--font-playfair', display: 'swap' });

export const metadata: Metadata = {
  title: { default: 'PatiCare Veteriner Kliniği — İstanbul | 7/24 Acil Veteriner', template: '%s | PatiCare' },
  description: 'PatiCare Veteriner Kliniği; kedi, köpek ve evcil hayvan dostlarınız için uzman veteriner hekim kadrosuyla 7/24 hizmetinizde. Randevu için hemen tıklayın.',
  keywords: ['veteriner', 'kedi veterineri', 'köpek veterineri', 'acil veteriner', 'aşı', 'kısırlaştırma', 'pet kuaför', 'İstanbul veteriner'],
  openGraph: { type: 'website', locale: 'tr_TR', siteName: 'PatiCare Veteriner Kliniği', title: 'PatiCare Veteriner Kliniği — Dostlarınız Emin Ellerde', description: 'Uzman veteriner kadromuzla 7/24 hizmetinizdeyiz.', images: [{ url: '/images/og-image.svg', width: 1200, height: 630 }] },
  twitter: { card: 'summary_large_image' },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" className={`${clashDisplay.variable} ${inter.variable} ${playfair.variable}`}>
      <head>
        <link rel="icon" href="/favicon.svg" />
        <meta name="theme-color" content="#1B4D5C" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'VeterinaryCare',
          name: 'PatiCare Veteriner Kliniği',
          description: 'İstanbul\'da kedi, köpek ve evcil hayvanlar için uzman veteriner kliniği.',
          telephone: '+902125550123',
          address: { '@type': 'PostalAddress', streetAddress: 'Bağdat Cad. No:123', addressLocality: 'Kadıköy', addressRegion: 'İstanbul', postalCode: '34710', addressCountry: 'TR' },
          openingHoursSpecification: [
            { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday','Tuesday','Wednesday','Thursday','Friday'], opens: '09:00', closes: '20:00' },
            { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Saturday', opens: '10:00', closes: '18:00' },
            { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Sunday', opens: '10:00', closes: '16:00' },
          ],
          emergencyService: { '@type': 'EmergencyService', available: true, hoursAvailable: '24/7' }
        }) }} />
      </head>
      <body className="min-h-screen bg-surface-warm text-[#1A1D20] antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
        <ScrollToTop />
        <KVKKBanner />
      </body>
    </html>
  );
}

import type { Metadata } from 'next';
import { ScrollReveal } from '@/components/animations/ScrollReveal';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { Camera, ZoomIn } from 'lucide-react';

export const metadata: Metadata = { title: 'Kliniğimizden Fotoğraflar', description: 'PatiCare Veteriner Kliniği\'nin modern ve hijyenik ortamını yakından görün.' };

const PHOTOS = [
  { title: 'Kliniğimiz Dış Cephe', cat: 'Bina & Otopark', img: '/images/clinic-1.svg' },
  { title: 'Resepsiyon & Danışma', cat: 'Giriş Katı', img: '/images/clinic-4.svg' },
  { title: 'Konforlu Bekleme Salonu', cat: 'Hasta Bekleme Alanı', img: '/images/clinic-4.svg' },
  { title: 'Modern Muayene Odası 1', cat: 'Klinik Kat 1', img: '/images/clinic-1.svg' },
  { title: 'Modern Muayene Odası 2', cat: 'Klinik Kat 1', img: '/images/clinic-2.svg' },
  { title: 'Tam Donanımlı Ameliyathane', cat: 'Cerrahi Ünite', img: '/images/clinic-2.svg' },
  { title: 'Sterilizasyon Ünitesi', cat: 'Cerrahi Hazırlık', img: '/images/clinic-3.svg' },
  { title: 'Laboratuvar & Tanı Merkezi', cat: 'Teknoloji Ünitesi', img: '/images/clinic-3.svg' },
  { title: 'Dijital Röntgen Odası', cat: 'Görüntüleme Merkezi', img: '/images/clinic-5.svg' },
  { title: 'Ultrason & EKG Odası', cat: 'Görüntüleme Merkezi', img: '/images/clinic-5.svg' },
  { title: 'Hasta Yatış Odası', cat: 'Müşahede Ünitesi', img: '/images/clinic-6.svg' },
  { title: 'Pet Kuaför & Bakım Odası', cat: 'Bakım Ünitesi', img: '/images/clinic-4.svg' },
];

export default function GaleriPage() {
  return (
    <>
      <section className="relative pt-32 pb-20 bg-white overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-30" />
        <div className="container-custom relative z-10 text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-brand-navy/10 text-brand-navy text-sm font-medium mb-4">Galeri</span>
          <h1 className="text-display-lg text-brand-navy mb-4">Kliniğimizden <span className="text-gradient">Kareler</span></h1>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">350m² modern kliniğimizin her köşesini yakından tanıyın. Hijyen ve konfor odaklı tasarımımızla dostlarınız kendini evinde hissedecek.</p>
        </div>
      </section>

      <section className="relative py-20 bg-surface-warm">
        <div className="container-custom">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PHOTOS.map((p, i) => (
              <ScrollReveal key={p.title} delay={i * 0.06}>
                <div className="group relative overflow-hidden rounded-3xl">
                  <div className="aspect-[4/3] relative overflow-hidden">
                    <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" style={{ backgroundImage: `url(${p.img})` }} />
                    <div className="absolute inset-0 bg-brand-navy/15 group-hover:bg-brand-navy/30 transition-all duration-500" />
                    <ZoomIn className="absolute inset-0 m-auto h-8 w-8 text-white/20 relative z-10 transition-all duration-300 group-hover:scale-125 group-hover:text-white/50" />
                  </div>
                  <div className="absolute inset-0 bg-brand-navy/50 flex items-end p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div>
                      <h3 className="text-white font-display font-semibold text-sm">{p.title}</h3>
                      <p className="text-white/60 text-xs">{p.cat}</p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <div className="text-center mt-14">
            <MagneticButton variant="primary" size="lg" href="/randevu">
              <Camera className="h-5 w-5" /> Kliniği Yerinde Görün — Randevu Al
            </MagneticButton>
          </div>
        </div>
      </section>
    </>
  );
}

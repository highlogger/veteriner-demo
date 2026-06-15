'use client';
import { Image as ImageIcon } from 'lucide-react';
import { ScrollReveal } from '@/components/animations/ScrollReveal';
import Link from 'next/link';

const GALLERY = [
  { title: 'Modern Muayene Odası', cat: 'Klinik İçi', img: '/images/clinic-1.svg', large: true },
  { title: 'Tam Donanımlı Ameliyathane', cat: 'Cerrahi Ünite', img: '/images/clinic-2.svg' },
  { title: 'Laboratuvar & Tanı Merkezi', cat: 'Teknoloji', img: '/images/clinic-3.svg' },
  { title: 'Konforlu Bekleme Salonu', cat: 'Resepsiyon', img: '/images/clinic-4.svg' },
  { title: 'Dijital Röntgen Odası', cat: 'Görüntüleme', img: '/images/clinic-5.svg' },
  { title: 'Pet Kuaför Odası', cat: 'Bakım Ünitesi', img: '/images/clinic-6.svg' },
];

export function GallerySection() {
  return (
    <section className="relative py-24 md:py-32 bg-white overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border-subtle to-transparent" />

      <div className="container-custom relative z-10">
        <ScrollReveal className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-brand-navy/10 text-brand-navy text-sm font-medium mb-4">Galeri</span>
          <h2 className="text-display-md text-brand-navy mb-4">Kliniğimizi <span className="text-gradient">Keşfedin</span></h2>
          <p className="text-lg text-text-secondary leading-relaxed">Modern ve hijyenik kliniğimizde dostlarınız kendini evinde hissedecek.</p>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {GALLERY.map((item, i) => (
            <ScrollReveal key={item.title} delay={i * 0.08}>
              <div className={`group relative overflow-hidden rounded-3xl ${item.large ? 'lg:col-span-2 lg:row-span-2' : ''}`}>
                <div className={`aspect-[4/3] ${item.large ? 'lg:aspect-[16/10]' : ''} relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" style={{ backgroundImage: `url(${item.img})` }} />
                  <div className="absolute inset-0 bg-brand-navy/20 group-hover:bg-brand-navy/40 transition-all duration-500" />

                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-brand-navy/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500">
                    <div className="text-center text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                      <ImageIcon className="h-10 w-10 mx-auto mb-3" />
                      <span className="text-sm font-medium">Fotoğrafı Görüntüle</span>
                    </div>
                  </div>
                </div>

                {/* Caption */}
                <div className="absolute bottom-0 left-0 right-0 p-5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.6), transparent)' }}>
                  <h4 className="text-white font-display font-semibold text-sm">{item.title}</h4>
                  <p className="text-white/70 text-xs">{item.cat}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href="/galeri" className="inline-flex items-center gap-2 text-brand-navy font-medium hover:text-brand-amber transition-colors">
            Tüm Fotoğrafları Gör <span className="text-lg">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

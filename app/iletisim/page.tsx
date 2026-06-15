import type { Metadata } from 'next';
import { ContactSection } from '@/components/sections/ContactSection';
import { MapPin, Navigation } from 'lucide-react';
import { MagneticButton } from '@/components/ui/MagneticButton';

export const metadata: Metadata = { title: 'İletişim & Ulaşım', description: 'PatiCare Veteriner Kliniği — Bağdat Cad. No:123, Kadıköy/İstanbul. Hemen bize ulaşın, randevu alın.' };

export default function IletisimPage() {
  return (
    <>
      <section className="relative pt-32 pb-16 bg-white overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-30" />
        <div className="container-custom relative z-10 text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-brand-amber/10 text-brand-amber text-sm font-medium mb-4">İletişim</span>
          <h1 className="text-display-lg text-brand-navy mb-4">Bize <span className="text-gradient">Ulaşın</span></h1>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">Konumumuzu ziyaret edin, arayın veya mesaj gönderin. Dostlarınızın sağlığı için her zaman yanınızdayız.</p>
        </div>
      </section>

      {/* Map Section */}
      <section className="relative bg-white overflow-hidden">
        <div className="container-custom">
          <div className="aspect-[21/9] max-h-[400px] rounded-3xl overflow-hidden bg-gradient-to-br from-brand-navy/10 via-brand-sage/5 to-brand-amber/5 border border-border-subtle relative flex items-center justify-center">
            {/* Map representation */}
            <div className="absolute inset-0 grid-pattern opacity-20" />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white/80" />

            {/* Streets grid simulation */}
            <div className="absolute inset-0 opacity-20">
              <div className="absolute top-1/3 left-0 right-0 h-px bg-brand-navy/40" />
              <div className="absolute top-2/3 left-0 right-0 h-px bg-brand-navy/30" />
              <div className="absolute top-0 bottom-0 left-1/3 w-px bg-brand-navy/30" />
              <div className="absolute top-0 bottom-0 left-2/3 w-px bg-brand-navy/20" />
              <div className="absolute top-[45%] left-0 right-0 h-1 bg-brand-navy/50" />
            </div>

            {/* Location pin */}
            <div className="relative z-10 text-center">
              <div className="flex items-center justify-center mb-3">
                <div className="relative">
                  <div className="h-10 w-10 rounded-full bg-brand-amber shadow-lg shadow-brand-amber/30 flex items-center justify-center animate-pulse-soft">
                    <MapPin className="h-5 w-5 text-white" />
                  </div>
                  <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-8 bg-brand-amber/40 rounded-full" />
                </div>
              </div>
              <div className="bg-white/90 backdrop-blur-sm rounded-2xl px-6 py-3 shadow-premium border border-border-subtle inline-block">
                <p className="font-display font-semibold text-brand-navy text-sm">PatiCare Veteriner Kliniği</p>
                <p className="text-xs text-text-muted mt-0.5">Bağdat Cad. No:123, Kadıköy/İstanbul</p>
              </div>
            </div>

            {/* Corner label */}
            <div className="absolute top-4 left-4 bg-white/80 backdrop-blur-sm rounded-xl px-3 py-1.5 text-xs text-text-muted border border-border-subtle">
              Google Maps • Canlı Konum
            </div>
          </div>

          <div className="text-center mt-6 mb-4">
            <MagneticButton variant="outline" size="sm">
              <Navigation className="h-4 w-4" /> Yol Tarifi Al
            </MagneticButton>
          </div>
        </div>
      </section>

      <ContactSection />
    </>
  );
}

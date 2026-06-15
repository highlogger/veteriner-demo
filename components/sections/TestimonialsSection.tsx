'use client';
import { useState, useEffect, useCallback } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const TESTIMONIALS = [
  { quote: 'Kedim Pamuk\'un aşıları ve kontrolleri için 3 yıldır PatiCare\'e geliyoruz. Dr. Ayşe Hanım\'ın ilgisi ve şefkati inanılmaz. Pamuk artık klinikten korkmuyor, hatta severek geliyor!', author: 'Elif Demir', pet: 'Pamuk — Tekir Kedi', rating: 5 },
  { quote: 'Golden Retriever cinsi köpeğimiz Tarçın\'ın kalça displazisi ameliyatını Dr. Mehmet Bey gerçekleştirdi. Operasyon ve sonrasındaki fizik tedavi sürecinde gösterdikleri özen için minnettarız.', author: 'Ahmet Yıldız', pet: 'Tarçın — Golden Retriever', rating: 5 },
  { quote: 'Gece yarısı köpeğimiz zehirlenme şüphesiyle acile başvurduk. 7/24 acil hizmetleri sayesinde hemen müdahale edildi ve Loki\'yi kurtardılar. İyi ki varlar!', author: 'Zeynep & Can Koç', pet: 'Loki — Husky', rating: 5 },
  { quote: 'Yavru kedimizi yeni sahiplendiğimizde çok acemiydik. PatiCare ekibi bize adeta bebek bakım rehberliği yaptı. Aşı takviminden beslenmeye her konuda destek oldular.', author: 'Deniz Arslan', pet: 'Zeytin — British Shorthair', rating: 5 },
];

export function TestimonialsSection() {
  const [active, setActive] = useState(0);
  const [autoplay, setAutoplay] = useState(true);

  const next = useCallback(() => setActive(p => (p+1)%TESTIMONIALS.length), []);
  const prev = useCallback(() => setActive(p => (p-1+TESTIMONIALS.length)%TESTIMONIALS.length), []);

  useEffect(() => { if (!autoplay) return; const t = setInterval(next, 5000); return () => clearInterval(t); }, [autoplay, next]);

  const t = TESTIMONIALS[active];

  return (
    <section className="relative py-24 md:py-32 bg-surface-warm overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-25" />
      <div className="absolute top-1/3 -right-40 w-96 h-96 bg-brand-sage/5 rounded-full blur-3xl" />

      <div className="container-custom relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-brand-sage/10 text-brand-sage text-sm font-medium mb-4">Yorumlar</span>
          <h2 className="text-display-md text-brand-navy mb-4">Pati Dostlarımız <span className="text-gradient">Ne Diyor?</span></h2>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="relative">
            <Quote className="absolute -top-6 -left-4 h-16 w-16 text-brand-navy/5 rotate-180" />
            <div className="relative bg-white rounded-3xl p-10 md:p-14 shadow-premium border border-border-subtle text-center">
              {/* Stars */}
              <div className="flex justify-center gap-0.5 mb-6">
                {[...Array(t.rating)].map((_, i) => <Star key={i} className="h-5 w-5 fill-brand-amber text-brand-amber" />)}
              </div>
              <blockquote className="font-editorial text-xl md:text-2xl text-brand-navy leading-relaxed mb-8 italic">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <div>
                <div className="font-display font-semibold text-brand-navy">{t.author}</div>
                <div className="text-sm text-text-muted mt-1">🐾 {t.pet}</div>
              </div>
            </div>

            <div className="flex items-center justify-center gap-4 mt-8">
              <button onClick={() => { prev(); setAutoplay(false); }} className="flex h-10 w-10 items-center justify-center rounded-full border border-border-default text-brand-navy hover:bg-white hover:border-brand-navy/30 transition-all " aria-label="Önceki"><ChevronLeft className="h-5 w-5" /></button>
              <div className="flex gap-2">
                {TESTIMONIALS.map((_, i) => (
                  <button key={i} onClick={() => { setActive(i); setAutoplay(false); }} className={`h-2 rounded-full transition-all duration-300  ${i===active ? 'w-8 bg-brand-navy' : 'w-2 bg-border-default'}`} aria-label={`${i+1}. yorum`} />
                ))}
              </div>
              <button onClick={() => { next(); setAutoplay(false); }} className="flex h-10 w-10 items-center justify-center rounded-full border border-border-default text-brand-navy hover:bg-white hover:border-brand-navy/30 transition-all " aria-label="Sonraki"><ChevronRight className="h-5 w-5" /></button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

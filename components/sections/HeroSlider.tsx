'use client';
import { useState, useEffect, useCallback } from 'react';
import { PawPrint, ChevronLeft, ChevronRight, Star, Clock, ShieldCheck, Stethoscope, Heart, Syringe } from 'lucide-react';
import { PawParticles } from '@/components/animations/PawParticles';
import { MagneticButton } from '@/components/ui/MagneticButton';

const SLIDES = [
  {
    id: 1,
    tag: 'PatiCare Veteriner Kliniği',
    title: <>Dostlarınız{' '}<span className="text-gradient">Emin Ellerde</span></>,
    desc: '2010\'dan beri minik dostlarımıza şefkatle hizmet veriyoruz. Uzman veteriner kadromuz ve son teknoloji ekipmanlarımızla her zaman yanınızdayız.',
    cta: { label: 'Randevu Al', href: '/randevu', icon: PawPrint },
    cta2: { label: 'Hizmetlerimiz', href: '/hizmetler', icon: Stethoscope },
    badges: [
      { icon: ShieldCheck, text: '15+ Yıl Deneyim', color: 'bg-white/10 text-white' },
      { icon: Star, text: '10.000+ Mutlu Pati', color: 'bg-white/10 text-white' },
      { icon: Clock, text: '7/24 Acil Servis', color: 'bg-white/10 text-white' },
    ],
    bg: 'from-brand-navy via-brand-navy/95 to-brand-navy/90',
    glow: 'bg-brand-sage/20',
  },
  {
    id: 2,
    tag: 'Acil Durumlarda',
    title: <>7/24{' '}<span className="text-gradient-warm">Acil Veteriner</span> Hizmeti</>,
    desc: 'Gece gündüz demeden acil durumlarda yanınızdayız. Tam donanımlı acil müdahale ünitemiz ve deneyimli ekibimizle 7/24 hizmetinizdeyiz.',
    cta: { label: 'Hemen Ara', href: 'tel:+902125550123', icon: Clock },
    cta2: { label: 'Randevu Al', href: '/randevu', icon: PawPrint },
    badges: [
      { icon: Clock, text: '7/24 Açık', color: 'bg-white/10 text-white' },
      { icon: ShieldCheck, text: 'Acil Müdahale', color: 'bg-white/10 text-white' },
      { icon: Star, text: 'Anında Tepki', color: 'bg-white/10 text-white' },
    ],
    bg: 'from-brand-amber via-brand-amber/95 to-brand-navy/90',
    glow: 'bg-brand-amber/20',
  },
  {
    id: 3,
    tag: 'Koruyucu Hekimlik',
    title: <>Sağlıklı Patiler{' '}<span className="text-gradient">Mutlu Yarınlar</span></>,
    desc: 'Aşılama, check-up ve koruyucu hekimlik hizmetlerimizle dostlarınızın sağlığını koruyor, hastalıkları oluşmadan önlüyoruz.',
    cta: { label: 'Randevu Al', href: '/randevu', icon: PawPrint },
    cta2: { label: 'Hizmetlerimiz', href: '/hizmetler', icon: Syringe },
    badges: [
      { icon: Heart, text: 'Koruyucu Hekimlik', color: 'bg-white/10 text-white' },
      { icon: ShieldCheck, text: 'Tam Aşı Takibi', color: 'bg-white/10 text-white' },
      { icon: Star, text: 'Düzenli Check-up', color: 'bg-white/10 text-white' },
    ],
    bg: 'from-brand-navy via-brand-sage/90 to-brand-navy/95',
    glow: 'bg-brand-navy/20',
  },
];

export function HeroSlider() {
  const [active, setActive] = useState(0);
  const [prev, setPrev] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [autoplay, setAutoplay] = useState(true);

  const goTo = useCallback((idx: number) => {
    if (animating || idx === active) return;
    setAnimating(true);
    setPrev(active);
    setActive(idx);
    setTimeout(() => setAnimating(false), 800);
  }, [active, animating]);

  const next = useCallback(() => goTo((active + 1) % SLIDES.length), [active, goTo]);
  const pre = useCallback(() => goTo((active - 1 + SLIDES.length) % SLIDES.length), [active, goTo]);

  useEffect(() => {
    if (!autoplay) return;
    const t = setInterval(next, 6000);
    return () => clearInterval(t);
  }, [autoplay, next]);

  const slide = SLIDES[active];
  const prevSlide = SLIDES[prev];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Active slide background */}
      <div className={`absolute inset-0 bg-gradient-to-br ${slide.bg} transition-all duration-1000`} />

      {/* Background hero image overlay */}
      <div className="absolute inset-0 opacity-[0.06] bg-center bg-cover transition-all duration-1000" style={{ backgroundImage: 'url(/images/hero-bg.svg)' }} />

      {/* Previous slide (for crossfade) */}
      <div className={`absolute inset-0 bg-gradient-to-br ${prevSlide.bg} transition-opacity duration-1000 ${animating ? 'opacity-0' : 'opacity-0'}`} />

      {/* Grid pattern */}
      <div className="absolute inset-0 grid-pattern opacity-[0.07]" />

      {/* Ambient glow */}
      <div className={`absolute w-[600px] h-[600px] rounded-full blur-3xl opacity-20 ${slide.glow} top-1/4 left-1/4`} />

      {/* Paw particles */}
      <PawParticles />

      {/* Content */}
      <div className="container-custom relative z-10 py-24 md:py-28">
        <div className="max-w-4xl mx-auto text-center">
          {/* Tag */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-card text-sm font-medium text-white/90 mb-8 animate-[fadeInUp_0.6s_ease-out]">
            <PawPrint className="h-3.5 w-3.5 text-brand-amber" />
            <span>{slide.tag}</span>
          </div>

          {/* Title */}
          <h1 className="text-display-xl text-white mb-6 animate-[fadeInUp_0.6s_ease-out_0.1s] [animation-fill-mode:backwards]" key={`t-${active}`}>
            {slide.title}
          </h1>

          {/* Description */}
          <p className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto mb-10 leading-relaxed animate-[fadeInUp_0.6s_ease-out_0.2s] [animation-fill-mode:backwards]" key={`d-${active}`}>
            {slide.desc}
          </p>

          {/* Badges */}
          <div className="flex flex-wrap items-center justify-center gap-3 mb-10 animate-[fadeInUp_0.6s_ease-out_0.3s] [animation-fill-mode:backwards]">
            {slide.badges.map((b) => (
              <span key={b.text} className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-medium backdrop-blur-sm ${b.color}`}>
                <b.icon className="h-3.5 w-3.5" /> {b.text}
              </span>
            ))}
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-[fadeInUp_0.6s_ease-out_0.4s] [animation-fill-mode:backwards]">
            <MagneticButton variant="primary" size="lg" href={slide.cta.href}>
              <slide.cta.icon className="h-5 w-5" /> {slide.cta.label}
            </MagneticButton>
            <MagneticButton variant="outline" size="lg" href={slide.cta2.href} className="border-white/30 text-white hover:bg-white/10 hover:border-white/50">
              <slide.cta2.icon className="h-5 w-5" /> {slide.cta2.label}
            </MagneticButton>
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl mx-auto animate-[fadeInUp_0.6s_ease-out_0.5s] [animation-fill-mode:backwards]">
            {[{ v: '15+', l: 'Yıllık Deneyim' }, { v: '10.000+', l: 'Mutlu Pati' }, { v: '5', l: 'Uzman Hekim' }, { v: '4.9', l: 'Google Puanı' }].map(s => (
              <div key={s.l} className="text-center">
                <div className="text-2xl md:text-3xl font-display font-semibold text-white">{s.v}</div>
                <div className="text-sm text-white/50 mt-1">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Navigation arrows */}
      <button onClick={() => { pre(); setAutoplay(false); }} className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-20 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20 transition-all " aria-label="Önceki">
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button onClick={() => { next(); setAutoplay(false); }} className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-20 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20 transition-all " aria-label="Sonraki">
        <ChevronRight className="h-5 w-5" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {SLIDES.map((_, i) => (
          <button key={i} onClick={() => { goTo(i); setAutoplay(false); }} className={`h-2 rounded-full transition-all duration-500  ${i === active ? 'w-10 bg-brand-amber' : 'w-2 bg-white/30 hover:bg-white/50'}`} aria-label={`Slide ${i+1}`} />
        ))}
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white/10 to-transparent pointer-events-none" />

      {/* CSS keyframes */}
      <style jsx>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}

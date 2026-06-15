'use client';
import { useEffect, useState, useCallback } from 'react';
import { PawPrint, ChevronDown, Star, Phone, Clock, ShieldCheck } from 'lucide-react';
import { PawParticles } from '@/components/animations/PawParticles';
import { MagneticButton } from '@/components/ui/MagneticButton';

export function HeroSection() {
  const [mp, setMp] = useState({ x: 0.5, y: 0.5 });
  const [loaded, setLoaded] = useState(false);
  useEffect(() => { setLoaded(true); }, []);

  const mm = useCallback((e: React.MouseEvent) => {
    const t = e.currentTarget as HTMLElement;
    const r = t.getBoundingClientRect();
    setMp({ x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height });
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20" onMouseMove={mm}>
      {/* Background layers */}
      <div className="absolute inset-0 bg-gradient-to-b from-surface-warm via-surface-warm to-white" />
      <div className="absolute inset-0 grid-pattern opacity-30" />

      {/* Ambient glows */}
      <div className="absolute w-[700px] h-[700px] rounded-full blur-3xl opacity-15 transition-transform duration-1000" style={{ background: 'radial-gradient(circle, rgba(126,200,164,0.35) 0%, transparent 70%)', transform: `translate(${(mp.x-0.5)*-30}px, ${(mp.y-0.5)*-30}px)`, left:'25%', top:'15%' }} />
      <div className="absolute w-[500px] h-[500px] rounded-full blur-3xl opacity-12 transition-transform duration-1000" style={{ background: 'radial-gradient(circle, rgba(232,120,74,0.25) 0%, transparent 70%)', transform: `translate(${(mp.x-0.5)*30}px, ${(mp.y-0.5)*30}px)`, right:'20%', bottom:'25%' }} />

      <PawParticles />

      <div className="container-custom relative z-10 py-16 md:py-24">
        <div className="max-w-4xl mx-auto text-center">
          {/* Trust badges */}
          <div className={`flex flex-wrap items-center justify-center gap-3 mb-8 transition-all duration-1000 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            {[
              { icon: ShieldCheck, text: '15+ Yıl Deneyim', color: 'bg-brand-navy/10 text-brand-navy' },
              { icon: Star, text: '10.000+ Mutlu Pati', color: 'bg-brand-amber/10 text-brand-amber' },
              { icon: Clock, text: '7/24 Acil Servis', color: 'bg-brand-sage/20 text-brand-sage' },
            ].map((b) => (
              <span key={b.text} className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-medium ${b.color}`}>
                <b.icon className="h-3.5 w-3.5" /> {b.text}
              </span>
            ))}
          </div>

          {/* Headline */}
          <h1 className={`text-display-xl mb-6 transition-all duration-1000 delay-200 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
            Dostlarınız{' '}
            <span className="text-gradient">Emin Ellerde</span>
          </h1>

          <p className={`text-lg md:text-xl text-text-secondary max-w-2xl mx-auto mb-10 leading-relaxed transition-all duration-1000 delay-400 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
            PatiCare Veteriner Kliniği olarak 2010&apos;dan beri minik dostlarımıza şefkatle hizmet veriyoruz.
            Uzman veteriner kadromuz ve son teknoloji ekipmanlarımızla yanınızdayız.
          </p>

          {/* CTA */}
          <div className={`flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 transition-all duration-1000 delay-600 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
            <MagneticButton variant="primary" size="lg" href="/randevu">
              <PawPrint className="h-5 w-5" /> Hemen Randevu Al
            </MagneticButton>
            <MagneticButton variant="outline" size="lg" href="tel:+902125550123">
              <Phone className="h-5 w-5" /> 7/24 Acil Hat
            </MagneticButton>
          </div>

          {/* Stats */}
          <div className={`grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl mx-auto transition-all duration-1000 delay-800 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
            {[{ v: '15+', l: 'Yıllık Deneyim' }, { v: '10.000+', l: 'Mutlu Pati' }, { v: '5', l: 'Uzman Hekim' }, { v: '4.9', l: 'Google Puanı' }].map(s => (
              <div key={s.l} className="text-center">
                <div className="text-2xl md:text-3xl font-display font-semibold text-brand-navy">{s.v}</div>
                <div className="text-sm text-text-muted mt-1">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className={`absolute bottom-8 left-1/2 -translate-x-1/2 transition-all duration-1000 delay-1000 ${loaded ? 'opacity-100' : 'opacity-0'}`}>
        <div className="flex flex-col items-center gap-2 text-text-muted">
          <span className="text-xs tracking-widest uppercase">Keşfet</span>
          <ChevronDown className="h-5 w-5 animate-bounce" />
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent pointer-events-none" />
    </section>
  );
}

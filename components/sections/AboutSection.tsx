'use client';
import { useEffect, useRef, useState } from 'react';
import { Heart, Award, Users, Building } from 'lucide-react';
import { ScrollReveal } from '@/components/animations/ScrollReveal';

const STATS = [
  { icon: Heart, v: 10000, s: '+', l: 'Tedavi Edilen Hasta', c: 'text-brand-amber', bg: 'bg-brand-amber/10' },
  { icon: Award, v: 15, s: '+', l: 'Yıllık Deneyim', c: 'text-brand-navy', bg: 'bg-brand-navy/10' },
  { icon: Users, v: 5, s: '', l: 'Uzman Veteriner', c: 'text-brand-sage', bg: 'bg-brand-sage/10' },
  { icon: Building, v: 350, s: 'm²', l: 'Modern Klinik Alanı', c: 'text-brand-navy', bg: 'bg-brand-navy/10' },
];

function AnimatedNumber({ t, s, v }: { t: number; s: string; v: boolean }) {
  const [c, setC] = useState(0);
  const raf = useRef(0);
  useEffect(() => { if (!v) return; const st = performance.now(); const anim = (n: number) => { const e = n-st; const p = Math.min(e/1800,1); const ed = 1-Math.pow(2,-10*p); setC(Math.floor(ed*t)); if (p<1) raf.current=requestAnimationFrame(anim); }; raf.current=requestAnimationFrame(anim); return () => cancelAnimationFrame(raf.current); }, [t,v]);
  return <span>{c.toLocaleString('tr-TR')}{s}</span>;
}

export function AboutSection() {
  const [vis, setVis] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => { const el = ref.current; if (!el) return; const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVis(true); o.unobserve(el); } }, { threshold: 0.05, rootMargin: '0px 0px 80px 0px' }); o.observe(el); return () => o.unobserve(el); }, []);

  return (
    <section className="relative py-24 md:py-32 bg-surface-warm overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-25" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-brand-navy/3 rounded-full blur-3xl" />
      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <ScrollReveal direction="left">
            <span className="inline-block px-4 py-1.5 rounded-full bg-brand-navy/10 text-brand-navy text-sm font-medium mb-4">Hakkımızda</span>
            <h2 className="text-display-md text-brand-navy mb-6">Sevgiyle <span className="text-gradient">Büyüyen</span> Bir Aileyiz</h2>
            <p className="text-text-secondary leading-relaxed mb-4">
              2010 yılında İstanbul Kadıköy&apos;de kurulan PatiCare Veteriner Kliniği, kurulduğu günden bu yana
              binlerce minik dosta şifa oldu. Modern tıbbi ekipmanlarımız ve deneyimli veteriner kadromuzla,
              dostlarınızın sağlığını her şeyin üstünde tutuyoruz.
            </p>
            <p className="text-text-secondary leading-relaxed mb-8">
              Misyonumuz; kedi, köpek ve tüm evcil hayvan dostlarımıza en yüksek standartlarda
              veteriner sağlık hizmeti sunmak. Koruyucu hekimlik yaklaşımımızla hastalıkları önlemeyi,
              şefkatli tedavi anlayışımızla da iyileştirmeyi hedefliyoruz.
            </p>
            <div className="flex flex-wrap gap-3">
              {['Modern Ekipman', '7/24 Acil', 'Otopark', 'Bekleme Salonu'].map(t => (
                <span key={t} className="px-4 py-2 rounded-full bg-white border border-border-subtle text-sm text-text-secondary font-medium">{t}</span>
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={0.2}>
            <div ref={ref} className="grid grid-cols-2 gap-5">
              {STATS.map((st, i) => (
                <div key={st.l} className={`${st.bg} rounded-3xl p-7 text-center group hover:scale-105 transition-transform duration-300`}>
                  <st.icon className={`h-8 w-8 ${st.c} mx-auto mb-3`} />
                  <div className={`text-3xl md:text-4xl font-display font-bold ${st.c} mb-1`}>
                    <AnimatedNumber t={st.v} s={st.s} v={vis} />
                  </div>
                  <div className="text-sm text-text-muted">{st.l}</div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

'use client';
import { Stethoscope, Syringe, Scissors, Bone, HeartPulse, Microscope, Dog, Cat, Baby } from 'lucide-react';
import { ScrollReveal } from '@/components/animations/ScrollReveal';
import Link from 'next/link';

const SERVICES = [
  { icon: Stethoscope, title: 'Genel Muayene', desc: 'Kapsamlı fiziksel muayene, check-up programları ve sağlık taraması hizmetlerimizle dostlarınızın sağlığını koruyoruz.', color: 'bg-brand-navy/10 text-brand-navy border-brand-navy/10' },
  { icon: Syringe, title: 'Aşılama', desc: 'Kedi ve köpekleriniz için karma aşı, kuduz aşısı ve özel aşı programları. Aşı takip sistemiyle hiçbir aşıyı kaçırmayın.', color: 'bg-brand-sage/20 text-brand-sage border-brand-sage/20' },
  { icon: Scissors, title: 'Cerrahi Operasyon', desc: 'Kısırlaştırma, yumuşak doku cerrahisi ve ortopedik operasyonlar. Tam donanımlı steril ameliyathanemiz mevcuttur.', color: 'bg-brand-amber/10 text-brand-amber border-brand-amber/20' },
  { icon: HeartPulse, title: 'Dahiliye & Kardiyoloji', desc: 'Kronik hastalık takibi, EKG, ekokardiyografi ve tansiyon takibi. İleri tetkik ve tedavi seçenekleri.', color: 'bg-brand-navy/10 text-brand-navy border-brand-navy/10' },
  { icon: Microscope, title: 'Laboratuvar', desc: 'Tam kan sayımı, biyokimya, hormon testleri ve idrar analizi. Sonuçlar aynı gün içerisinde çıkar.', color: 'bg-brand-sage/20 text-brand-sage border-brand-sage/20' },
  { icon: Bone, title: 'Dijital Röntgen', desc: 'Son teknoloji dijital röntgen cihazımızla anında görüntüleme. Kemik kırıkları ve iç organ değerlendirmesi.', color: 'bg-brand-amber/10 text-brand-amber border-brand-amber/20' },
  { icon: Dog, title: 'Pet Kuaför', desc: 'Profesyonel tıraş, banyo ve cilt bakımı. Medical pet kuaför hizmetiyle dostlarınız hem temiz hem sağlıklı.', color: 'bg-brand-navy/10 text-brand-navy border-brand-navy/10' },
  { icon: Baby, title: 'Yavru Bakım Paketi', desc: 'Yeni aile bireyiniz için özel check-up, beslenme danışmanlığı ve aşı takvimi planlaması.', color: 'bg-brand-sage/20 text-brand-sage border-brand-sage/20' },
];

export function ServicesSection() {
  return (
    <section id="hizmetler" className="relative py-24 md:py-32 bg-white overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border-subtle to-transparent" />
      <div className="absolute top-40 right-0 w-96 h-96 bg-brand-sage/5 rounded-full blur-3xl" />
      <div className="container-custom relative z-10">
        <ScrollReveal className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-brand-sage/10 text-brand-sage text-sm font-medium mb-4">Hizmetlerimiz</span>
          <h2 className="text-display-md text-brand-navy mb-4">Dostlarınız İçin <span className="text-gradient">Her Şey</span></h2>
          <p className="text-lg text-text-secondary leading-relaxed">Koruyucu hekimlikten cerrahi operasyonlara, pet kuaförden laboratuvar hizmetlerine kadar tüm veterinerlik hizmetlerini tek çatı altında sunuyoruz.</p>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {SERVICES.map((s, i) => (
            <ScrollReveal key={s.title} delay={i * 0.07}>
              <div className={`group relative p-7 rounded-3xl bg-white border ${s.color} transition-all duration-500 hover:shadow-premium card-lift`}>
                <div className={`inline-flex items-center justify-center h-14 w-14 rounded-2xl ${s.color} mb-5 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}>
                  <s.icon className="h-6 w-6" />
                </div>
                <h3 className="font-display text-lg font-semibold text-brand-navy mb-2.5">{s.title}</h3>
                <p className="text-text-secondary text-sm leading-relaxed">{s.desc}</p>
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-transparent via-transparent to-brand-sage/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              </div>
            </ScrollReveal>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href="/hizmetler" className="inline-flex items-center gap-2 text-brand-navy font-medium hover:text-brand-amber transition-colors ">
            Tüm Hizmetleri Gör <span className="text-lg">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

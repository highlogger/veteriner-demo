'use client';
import { PawPrint, Award, Stethoscope, GraduationCap } from 'lucide-react';
import { ScrollReveal } from '@/components/animations/ScrollReveal';
import Link from 'next/link';

const TEAM = [
  { name: 'Dr. Ayşe Yılmaz', role: 'Başhekim & Kurucu', spec: 'Dahiliye & Kardiyoloji', exp: '18 yıl', edu: 'İstanbul Üni. Vet. Fak.', initials: 'AY', color: 'bg-brand-navy' },
  { name: 'Dr. Mehmet Demir', role: 'Cerrahi Uzmanı', spec: 'Genel Cerrahi & Ortopedi', exp: '12 yıl', edu: 'Ankara Üni. Vet. Fak.', initials: 'MD', color: 'bg-brand-sage' },
  { name: 'Dr. Zeynep Kaya', role: 'Veteriner Hekim', spec: 'İç Hastalıkları', exp: '8 yıl', edu: 'Uludağ Üni. Vet. Fak.', initials: 'ZK', color: 'bg-brand-amber' },
  { name: 'Dr. Can Özdemir', role: 'Veteriner Hekim', spec: 'Radyoloji & Görüntüleme', exp: '6 yıl', edu: 'İstanbul Üni. Vet. Fak.', initials: 'CÖ', color: 'bg-brand-navy' },
];

export function TeamSection() {
  return (
    <section className="relative py-24 md:py-32 bg-white overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border-subtle to-transparent" />
      <div className="absolute bottom-20 left-0 w-80 h-80 bg-brand-amber/5 rounded-full blur-3xl" />

      <div className="container-custom relative z-10">
        <ScrollReveal className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-brand-amber/10 text-brand-amber text-sm font-medium mb-4">Ekibimiz</span>
          <h2 className="text-display-md text-brand-navy mb-4">Uzman <span className="text-gradient">Veteriner</span> Kadromuz</h2>
          <p className="text-lg text-text-secondary leading-relaxed">Her biri kendi alanında uzmanlaşmış, şefkatli ve deneyimli veteriner hekimlerimizle tanışın.</p>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TEAM.map((doc, i) => (
            <ScrollReveal key={doc.name} delay={i * 0.1}>
              <div className="group relative text-center">
                {/* Avatar */}
                <div className="relative mx-auto mb-5 w-36 h-36">
                  <div className={`w-full h-full rounded-3xl ${doc.color} flex items-center justify-center text-white font-display text-3xl font-bold shadow-premium group-hover:scale-105 group-hover:shadow-premium-lg transition-all duration-300`}>
                    {doc.initials}
                  </div>
                  <div className="absolute -bottom-2 -right-2 flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-md border border-border-subtle">
                    <PawPrint className="h-4 w-4 text-brand-amber" />
                  </div>
                </div>

                <h3 className="font-display text-lg font-semibold text-brand-navy mb-1">{doc.name}</h3>
                <p className="text-brand-amber text-sm font-medium mb-2">{doc.role}</p>
                <p className="text-text-muted text-sm mb-3">{doc.spec}</p>

                <div className="flex items-center justify-center gap-3 text-xs text-text-muted">
                  <span className="flex items-center gap-1"><Award className="h-3 w-3" /> {doc.exp}</span>
                  <span className="flex items-center gap-1"><GraduationCap className="h-3 w-3" /> {doc.edu}</span>
                </div>

                <div className="absolute inset-0 rounded-3xl bg-gradient-to-b from-transparent via-transparent to-brand-sage/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none -z-10" />
              </div>
            </ScrollReveal>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href="/ekibimiz" className="inline-flex items-center gap-2 text-brand-navy font-medium hover:text-brand-amber transition-colors ">
            Tüm Ekibi Gör <span className="text-lg">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

import type { Metadata } from 'next';
import { Award, GraduationCap, Heart, PawPrint, Star } from 'lucide-react';
import { ScrollReveal } from '@/components/animations/ScrollReveal';
import { MagneticButton } from '@/components/ui/MagneticButton';

export const metadata: Metadata = {
  title: 'Veteriner Ekibimiz',
  description: 'PatiCare Veteriner Kliniği uzman kadrosuyla tanışın. Deneyimli veteriner hekimlerimiz dostlarınızın sağlığı için burada.',
};

const FULL_TEAM = [
  { name: 'Dr. Ayşe Yılmaz', role: 'Başhekim & Kurucu', spec: 'Dahiliye & Kardiyoloji Uzmanı', exp: '18 yıl', edu: 'İstanbul Üni. Veteriner Fakültesi (2006)', bio: 'Klinik kurucumuz Dr. Ayşe Yılmaz, özellikle kardiyoloji alanında uzmanlaşmış olup 18 yıllık deneyimiyle hastalarımıza hizmet vermektedir. Aynı zamanda İstanbul Veteriner Odası üyesidir.', certs: ['ESVC Kardiyoloji Sertifikası', 'Küçük Hayvan Dahiliye Uzmanlığı'] },
  { name: 'Dr. Mehmet Demir', role: 'Cerrahi Uzmanı', spec: 'Genel Cerrahi & Ortopedi', exp: '12 yıl', edu: 'Ankara Üni. Veteriner Fakültesi (2012)', bio: 'Dr. Mehmet Demir, yumuşak doku cerrahisi ve ortopedi alanlarında uzmanlaşmıştır. 1000\'den fazla başarılı operasyon gerçekleştirmiştir.', certs: ['AO/VET Ortopedi Sertifikası', 'İleri Cerrahi Teknikleri'] },
  { name: 'Dr. Zeynep Kaya', role: 'Veteriner Hekim', spec: 'İç Hastalıkları Uzmanı', exp: '8 yıl', edu: 'Uludağ Üni. Veteriner Fakültesi (2016)', bio: 'Dr. Zeynep Kaya, iç hastalıkları ve endokrinoloji konularında uzmanlaşmıştır. Özellikle diyabet ve tiroid hastalıklarının yönetiminde deneyimlidir.', certs: ['Küçük Hayvan Endokrinoloji Sertifikası', 'Ultrasonografi Uzmanlığı'] },
  { name: 'Dr. Can Özdemir', role: 'Veteriner Hekim', spec: 'Radyoloji & Görüntüleme', exp: '6 yıl', edu: 'İstanbul Üni. Veteriner Fakültesi (2018)', bio: 'Dr. Can Özdemir, dijital görüntüleme ve radyoloji alanında uzmanlaşmıştır. Klinik içi ultrason ve röntgen değerlendirmelerini yönetmektedir.', certs: ['Radyoloji Uzmanlık Sertifikası', 'Abdominal Ultrasonografi'] },
  { name: 'Dr. Sude Aydın', role: 'Veteriner Hekim', spec: 'Diş Sağlığı & Periodontoloji', exp: '5 yıl', edu: 'İstanbul Üni. Veteriner Fakültesi (2019)', bio: 'Dr. Sude Aydın, veteriner diş hekimliği alanında uzmanlaşmıştır. Ultrasonik diş temizliği ve periodontal tedavileri gerçekleştirmektedir.', certs: ['Veteriner Diş Hekimliği Sertifikası'] },
];

export default function EkibimizPage() {
  return (
    <>
      <section className="relative pt-32 pb-20 bg-white overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-30" />
        <div className="container-custom relative z-10 text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-brand-amber/10 text-brand-amber text-sm font-medium mb-4">Ekibimiz</span>
          <h1 className="text-display-lg text-brand-navy mb-4">Uzman <span className="text-gradient">Veteriner</span> Kadromuz</h1>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">Her biri kendi alanında uzmanlaşmış, şefkatli ve deneyimli veteriner hekimlerimizle tanışın.</p>
        </div>
      </section>

      <section className="relative py-20 bg-surface-warm">
        <div className="container-custom">
          <div className="space-y-10 max-w-4xl mx-auto">
            {FULL_TEAM.map((doc, i) => (
              <ScrollReveal key={doc.name} delay={i * 0.08}>
                <div className={`bg-white rounded-3xl p-8 shadow-sm border border-border-subtle hover:shadow-premium transition-all duration-300 ${i === 0 ? 'ring-1 ring-brand-amber/20' : ''}`}>
                  {i === 0 && <span className="inline-block px-3 py-1 rounded-full bg-brand-amber/10 text-brand-amber text-xs font-bold mb-4"><Star className="h-3 w-3 inline mr-1" />Kurucu Hekim</span>}
                  <div className="flex flex-col md:flex-row gap-6">
                    <div className="flex-shrink-0 text-center">
                      <div className={`h-28 w-28 rounded-3xl flex items-center justify-center text-white font-display text-2xl font-bold mx-auto shadow-premium ${i===0 ? 'bg-brand-navy' : i===1 ? 'bg-brand-sage' : i===2 ? 'bg-brand-amber' : i===3 ? 'bg-brand-navy' : 'bg-brand-sage'}`}>
                        {doc.name.split(' ').slice(1).map(n=>n[0]).join('')}
                      </div>
                    </div>
                    <div className="flex-1">
                      <h2 className="font-display text-xl font-semibold text-brand-navy mb-1">{doc.name}</h2>
                      <p className="text-brand-amber text-sm font-medium mb-3">{doc.role} — {doc.spec}</p>
                      <p className="text-text-secondary text-sm leading-relaxed mb-4">{doc.bio}</p>
                      <div className="flex flex-wrap gap-3 mb-4">
                        <span className="flex items-center gap-1.5 text-xs text-text-muted bg-surface-muted px-3 py-1.5 rounded-full"><Award className="h-3.5 w-3.5" /> {doc.exp}</span>
                        <span className="flex items-center gap-1.5 text-xs text-text-muted bg-surface-muted px-3 py-1.5 rounded-full"><GraduationCap className="h-3.5 w-3.5" /> {doc.edu}</span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {doc.certs.map(c => (
                          <span key={c} className="text-xs text-brand-sage bg-brand-sage/10 px-3 py-1 rounded-full flex items-center gap-1"><Heart className="h-3 w-3" /> {c}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <div className="text-center mt-16">
            <MagneticButton variant="primary" size="lg" href="/randevu">
              <PawPrint className="h-5 w-5" /> Hemen Randevu Al
            </MagneticButton>
          </div>
        </div>
      </section>
    </>
  );
}

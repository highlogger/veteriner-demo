import type { Metadata } from 'next';
import { Stethoscope, Syringe, Scissors, HeartPulse, Microscope, Bone, Dog, Baby, Cat, Shield, Sparkles } from 'lucide-react';
import { ScrollReveal } from '@/components/animations/ScrollReveal';
import { MagneticButton } from '@/components/ui/MagneticButton';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Veteriner Hizmetlerimiz',
  description: 'Genel muayene, aşılama, cerrahi operasyon, pet kuaför, laboratuvar ve daha fazlası. PatiCare Veteriner Kliniği\'nin tüm hizmetlerini keşfedin.',
};

const ALL_SERVICES = [
  { icon: Stethoscope, title: 'Genel Muayene', desc: 'Kapsamlı fiziksel muayene, check-up programları, sağlık taraması ve düzenli takip hizmetleriyle dostlarınızın sağlığını koruyoruz. Her muayenede detaylı değerlendirme yapıyor, erken teşhis imkanı sağlıyoruz.', price: '₺750\'den başlayan', details: ['Tam fiziksel muayene', 'Kalp ve akciğer dinleme', 'Ateş ölçümü', 'Göz, kulak, diş kontrolü', 'Kilo ve beslenme değerlendirmesi'] },
  { icon: Syringe, title: 'Aşılama', desc: 'Kedi ve köpekleriniz için karma aşı, kuduz aşısı, mantar aşısı ve özel aşı programları. Aşı takip sistemi ve SMS ile otomatik hatırlatma.', price: 'Aşı türüne göre', details: ['Karma aşı (Köpek)', 'Karma aşı (Kedi)', 'Kuduz aşısı', 'Kennel Cough aşısı', 'Lösemi aşısı'] },
  { icon: Scissors, title: 'Cerrahi Operasyon', desc: 'Steril ameliyathanemizde kısırlaştırma, yumuşak doku cerrahisi ve ortopedik operasyonlar. Ameliyat öncesi detaylı değerlendirme ve sonrası bakım.', price: 'Operasyona göre', details: ['Kısırlaştırma (Kedi/Köpek)', 'Yumuşak doku cerrahisi', 'Ortopedik operasyonlar', 'Tümör operasyonları', 'Sezaryen'] },
  { icon: HeartPulse, title: 'Dahiliye & Kardiyoloji', desc: 'Kronik hastalıkların takibi, EKG, ekokardiyografi ve tansiyon takibi. İleri tetkik ve tedavi seçenekleriyle bütüncül yaklaşım.', price: '₺1.200\'den başlayan', details: ['EKG çekimi', 'Ekokardiyografi', 'Tansiyon takibi', 'Kronik hastalık yönetimi', 'Diyabet takibi'] },
  { icon: Microscope, title: 'Laboratuvar Hizmetleri', desc: 'Tam kan sayımı, biyokimya, hormon testleri ve idrar analizi. Son teknoloji cihazlarımızla sonuçlar aynı gün çıkar.', price: 'Test türüne göre', details: ['Tam kan sayımı (Hemogram)', 'Biyokimya paneli', 'Hormon testleri', 'İdrar analizi', 'Sitolojik inceleme'] },
  { icon: Bone, title: 'Dijital Görüntüleme', desc: 'Son teknoloji dijital röntgen ve ultrason cihazlarımızla anında görüntüleme. Kemik kırıkları ve iç organ değerlendirmesi.', price: '₺900\'den başlayan', details: ['Dijital röntgen', 'Ultrasonografi', 'Batın ultrasonu', 'Gebelik takibi', 'Ortopedik değerlendirme'] },
  { icon: Dog, title: 'Pet Kuaför', desc: 'Profesyonel tıraş, banyo, cilt bakımı ve medical pet kuaför hizmeti. Dostlarınız hem temiz hem sağlıklı. Cilt problemlerinin erken tespiti.', price: '₺500\'den başlayan', details: ['Profesyonel tıraş', 'Medikal banyo', 'Tırnak kesimi', 'Kulak temizliği', 'Cilt bakımı'] },
  { icon: Baby, title: 'Yavru Bakım Paketi', desc: 'Yeni aile bireyiniz için özel check-up, beslenme danışmanlığı, aşı takvimi planlaması ve davranış danışmanlığı.', price: '₺1.500\'den başlayan', details: ['İlk muayene & check-up', 'Aşı takvimi planlaması', 'Beslenme danışmanlığı', 'Parazit kontrolü', 'Tuvalet eğitimi önerileri'] },
  { icon: Cat, title: 'Diş Sağlığı', desc: 'Diş taşı temizliği, diş çekimi ve ağız sağlığı kontrolü. Ultrasonik diş temizleme cihazımızla profesyonel ağız bakımı.', price: '₺1.800\'den başlayan', details: ['Diş taşı temizliği', 'Diş çekimi', 'Ağız sağlığı kontrolü', 'Diş eti tedavisi', 'Beslenme önerileri'] },
  { icon: Shield, title: 'Mikroçip & Pasaport', desc: 'Evcil hayvanınızın kimliklendirilmesi ve uluslararası seyahatleri için mikroçip uygulaması ve AB pasaport işlemleri.', price: '₺600\'den başlayan', details: ['Mikroçip uygulaması', 'AB pasaport çıkarma', 'Kimliklendirme', 'Seyahat sağlık raporu', 'Aşı kartı düzenleme'] },
  { icon: Sparkles, title: 'Beslenme Danışmanlığı', desc: 'Dostunuzun yaşına, ırkına ve sağlık durumuna özel beslenme programı. Obezite yönetimi ve özel diyet planlaması.', price: '₺600', details: ['Irka özel beslenme planı', 'Obezite yönetimi', 'Alerji diyetleri', 'Yavru beslenmesi', 'Yaşlı hayvan diyeti'] },
];

export default function HizmetlerPage() {
  return (
    <>
      {/* Page header */}
      <section className="relative pt-32 pb-20 bg-white overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-30" />
        <div className="container-custom relative z-10 text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-brand-sage/10 text-brand-sage text-sm font-medium mb-4">Hizmetlerimiz</span>
          <h1 className="text-display-lg text-brand-navy mb-4">Tüm <span className="text-gradient">Veterinerlik</span> Hizmetleri</h1>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">Dostlarınızın ihtiyaç duyabileceği tüm sağlık hizmetlerini modern ekipmanlarımız ve uzman kadromuzla sunuyoruz.</p>
        </div>
      </section>

      {/* Services detail */}
      <section className="relative py-20 bg-surface-warm">
        <div className="container-custom">
          <div className="space-y-8 max-w-4xl mx-auto">
            {ALL_SERVICES.map((s, i) => (
              <ScrollReveal key={s.title} delay={i * 0.05}>
                <div className="bg-white rounded-3xl p-8 shadow-sm border border-border-subtle hover:shadow-premium transition-all duration-300">
                  <div className="flex flex-col md:flex-row md:items-start gap-6">
                    <div className="flex-shrink-0 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-navy/10 text-brand-navy">
                      <s.icon className="h-6 w-6" />
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-3">
                        <h2 className="font-display text-xl font-semibold text-brand-navy">{s.title}</h2>
                        <span className="text-sm font-medium text-brand-amber bg-brand-amber/5 px-3 py-1 rounded-full">{s.price}</span>
                      </div>
                      <p className="text-text-secondary text-sm leading-relaxed mb-4">{s.desc}</p>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {s.details.map(d => (
                          <li key={d} className="flex items-center gap-2 text-sm text-text-muted">
                            <div className="h-1.5 w-1.5 rounded-full bg-brand-sage shrink-0" /> {d}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <div className="text-center mt-16">
            <MagneticButton variant="primary" size="lg" href="/randevu">
              <Stethoscope className="h-5 w-5" /> Randevu Al
            </MagneticButton>
          </div>
        </div>
      </section>
    </>
  );
}

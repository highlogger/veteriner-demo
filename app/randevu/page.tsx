import type { Metadata } from 'next';
import { AppointmentForm } from './AppointmentForm';

export const metadata: Metadata = {
  title: 'Online Randevu',
  description: 'PatiCare Veteriner Kliniği\'ne online randevu oluşturun. Hızlı, kolay ve ücretsiz. Dostlarınızın sağlığı için hemen randevu alın.',
};

export default function RandevuPage() {
  return (
    <>
      <section className="relative pt-32 pb-20 bg-white overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-30" />
        <div className="container-custom relative z-10 text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-brand-sage/10 text-brand-sage text-sm font-medium mb-4">Randevu</span>
          <h1 className="text-display-lg text-brand-navy mb-4">Online <span className="text-gradient">Randevu</span> Al</h1>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">Aşağıdaki formu doldurun, size en uygun saatte randevunuzu oluşturalım. Acil durumlar için lütfen <a href="tel:+902125550123" className="text-brand-amber font-medium underline">7/24 acil hattımızı</a> arayın.</p>
        </div>
      </section>
      <AppointmentForm />
    </>
  );
}

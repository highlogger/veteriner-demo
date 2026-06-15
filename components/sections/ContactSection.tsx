'use client';
import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2, PawPrint } from 'lucide-react';
import { ScrollReveal } from '@/components/animations/ScrollReveal';

const INFO = [
  { icon: Phone, label: 'Telefon', value: '+90 (212) 555 01 23', sub: '7/24 Acil Hat', color: 'bg-brand-amber/10 text-brand-amber' },
  { icon: Mail, label: 'E-posta', value: 'info@paticare.com.tr', sub: 'En geç 2 saat içinde dönüş', color: 'bg-brand-navy/10 text-brand-navy' },
  { icon: MapPin, label: 'Adres', value: 'Bağdat Cad. No:123, Kadıköy', sub: 'İstanbul / Türkiye', color: 'bg-brand-sage/20 text-brand-sage' },
  { icon: Clock, label: 'Çalışma Saatleri', value: 'Hafta içi: 09:00 - 20:00', sub: 'Cmt: 10:00-18:00 | Pazar: 10:00-16:00', color: 'bg-brand-amber/10 text-brand-amber' },
];

export function ContactSection() {
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  const submit = (e: React.FormEvent) => { e.preventDefault(); setSending(true); setTimeout(() => { setSending(false); setSent(true); }, 1500); };

  return (
    <section className="relative py-24 md:py-32 bg-surface-warm overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-25" />
      <div className="absolute bottom-20 right-0 w-80 h-80 bg-brand-sage/5 rounded-full blur-3xl" />

      <div className="container-custom relative z-10">
        <ScrollReveal className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-brand-amber/10 text-brand-amber text-sm font-medium mb-4">İletişim</span>
          <h2 className="text-display-md text-brand-navy mb-4">Bize <span className="text-gradient">Ulaşın</span></h2>
          <p className="text-lg text-text-secondary leading-relaxed">Sorularınız için bir telefon kadar yakınınızdayız. Hemen iletişime geçin.</p>
        </ScrollReveal>

        <div className="grid lg:grid-cols-5 gap-10 max-w-5xl mx-auto">
          {/* Info cards */}
          <div className="lg:col-span-2 space-y-4">
            {INFO.map((item, i) => (
              <ScrollReveal key={item.label} delay={i * 0.1} direction="left">
                <div className="p-5 rounded-2xl bg-white border border-border-subtle hover:shadow-premium transition-all duration-300 card-lift">
                  <div className="flex items-start gap-4">
                    <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${item.color} shrink-0`}>
                      <item.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-brand-navy mb-1">{item.label}</h4>
                      <p className="text-sm text-text-secondary font-medium">{item.value}</p>
                      <p className="text-xs text-text-muted mt-0.5">{item.sub}</p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* Contact form */}
          <ScrollReveal direction="right" delay={0.2} className="lg:col-span-3">
            <div className="bg-white rounded-3xl p-8 shadow-premium border border-border-subtle">
              {sent ? (
                <div className="text-center py-12">
                  <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-brand-sage/10 mb-6">
                    <CheckCircle2 className="h-8 w-8 text-brand-sage" />
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-brand-navy mb-2">Mesajınız Alındı!</h3>
                  <p className="text-text-muted">En kısa sürede size dönüş yapacağız. 🐾</p>
                </div>
              ) : (
                <>
                  <h3 className="font-display text-xl font-semibold text-brand-navy mb-6">Mesaj Gönderin</h3>
                  <form onSubmit={submit} className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-text-secondary mb-1.5">Ad Soyad</label>
                        <input type="text" required placeholder="Adınız" className="w-full px-4 py-3 rounded-xl border border-border-default text-sm focus:outline-none focus:border-brand-navy/40 focus:ring-2 focus:ring-brand-navy/5 transition-all " />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-text-secondary mb-1.5">Telefon</label>
                        <input type="tel" required placeholder="+90 5__ ___ __ __" className="w-full px-4 py-3 rounded-xl border border-border-default text-sm focus:outline-none focus:border-brand-navy/40 focus:ring-2 focus:ring-brand-navy/5 transition-all " />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-text-secondary mb-1.5">E-posta</label>
                      <input type="email" required placeholder="ornek@email.com" className="w-full px-4 py-3 rounded-xl border border-border-default text-sm focus:outline-none focus:border-brand-navy/40 focus:ring-2 focus:ring-brand-navy/5 transition-all " />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-text-secondary mb-1.5">Konu</label>
                      <select defaultValue="" className="w-full px-4 py-3 rounded-xl border border-border-default text-sm bg-white focus:outline-none focus:border-brand-navy/40 focus:ring-2 focus:ring-brand-navy/5 transition-all ">
                        <option value="" disabled>Konu seçiniz</option>
                        <option>Randevu Bilgisi</option>
                        <option>Genel Soru</option>
                        <option>Acil Durum</option>
                        <option>Fiyat Bilgisi</option>
                        <option>Diğer</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-text-secondary mb-1.5">Mesajınız</label>
                      <textarea required rows={4} placeholder="Mesajınızı yazın..." className="w-full px-4 py-3 rounded-xl border border-border-default text-sm focus:outline-none focus:border-brand-navy/40 focus:ring-2 focus:ring-brand-navy/5 transition-all resize-none " />
                    </div>
                    <button type="submit" disabled={sending} className="w-full py-3.5 rounded-xl bg-brand-navy text-white font-display font-medium flex items-center justify-center gap-2 hover:bg-brand-navy/90 hover:shadow-lg hover:shadow-brand-navy/20 transition-all disabled:opacity-70 ">
                      {sending ? (
                        <><div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Gönderiliyor...</>
                      ) : (
                        <><Send className="h-4 w-4" /> Mesaj Gönder</>
                      )}
                    </button>
                  </form>
                </>
              )}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

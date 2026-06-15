'use client';
import { useState } from 'react';
import { Calendar, Clock, User, Phone, Mail, MessageSquare, CheckCircle2, PawPrint, Dog, Cat, HelpCircle } from 'lucide-react';
import { ScrollReveal } from '@/components/animations/ScrollReveal';

export function AppointmentForm() {
  const [step, setStep] = useState(1);
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', email: '', petName: '', petType: '', petBreed: '', service: '', date: '', time: '', note: '' });

  const update = (f: string, v: string) => setForm(p => ({ ...p, [f]: v }));

  const submit = (e: React.FormEvent) => { e.preventDefault(); setSending(true); setTimeout(() => { setSending(false); setSent(true); }, 1800); };

  // Quick date/times
  const dates = Array.from({length:7}, (_,i) => { const d = new Date(); d.setDate(d.getDate()+i+1); return d; });
  const times = ['09:00','09:30','10:00','10:30','11:00','11:30','13:00','13:30','14:00','14:30','15:00','15:30','16:00','16:30','17:00','17:30'];
  const services = ['Genel Muayene','Aşılama','Cerrahi Operasyon','Diş Sağlığı','Pet Kuaför','Laboratuvar Testi','Görüntüleme','Kontrol Muayenesi','Diğer'];

  if (sent) {
    return (
      <section className="relative py-20 bg-surface-warm">
        <div className="container-custom max-w-lg mx-auto text-center">
          <div className="bg-white rounded-3xl p-12 shadow-premium border border-border-subtle">
            <div className="inline-flex items-center justify-center h-20 w-20 rounded-full bg-brand-sage/10 mb-6">
              <CheckCircle2 className="h-10 w-10 text-brand-sage" />
            </div>
            <h2 className="font-display text-2xl font-semibold text-brand-navy mb-3">Randevu Talebiniz Alındı! 🐾</h2>
            <p className="text-text-secondary mb-6">Ekibimiz en kısa sürede sizinle iletişime geçerek randevunuzu onaylayacaktır. Ortalama dönüş süremiz <strong className="text-brand-navy">1 saattir</strong>.</p>
            <div className="bg-surface-warm rounded-2xl p-4 text-left text-sm text-text-secondary space-y-2">
              <p><strong className="text-brand-navy">Acil durumlar için:</strong></p>
              <p className="flex items-center gap-2"><Phone className="h-4 w-4 text-brand-amber" /> <a href="tel:+902125550123" className="text-brand-navy font-semibold">+90 (212) 555 01 23</a></p>
              <p className="text-xs text-text-muted">7/24 acil veteriner hizmeti</p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative py-16 bg-surface-warm">
      <div className="container-custom max-w-2xl mx-auto">
        {/* Step indicator */}
        <div className="flex items-center justify-center gap-2 mb-12">
          {[1,2,3].map(s => (
            <div key={s} className="flex items-center gap-2">
              <div className={`flex items-center justify-center h-10 w-10 rounded-full font-display font-semibold text-sm transition-all duration-300 ${step >= s ? 'bg-brand-navy text-white shadow-md' : 'bg-white border-2 border-border-default text-text-muted'}`}>{s}</div>
              {s < 3 && <div className={`h-0.5 w-10 rounded transition-all duration-300 ${step > s ? 'bg-brand-navy' : 'bg-border-default'}`} />}
            </div>
          ))}
        </div>
        <div className="text-center mb-10">
          <p className="text-sm text-text-muted">{step === 1 ? 'Adım 1/3 — İletişim Bilgileri' : step === 2 ? 'Adım 2/3 — Dostunuzun Bilgileri' : 'Adım 3/3 — Randevu Zamanı'}</p>
        </div>

        <ScrollReveal key={step}>
          <form onSubmit={(e) => { e.preventDefault(); if (step < 3) setStep(step+1); else submit(e); }} className="bg-white rounded-3xl p-8 shadow-premium border border-border-subtle">
            {step === 1 && (
              <div className="space-y-4">
                <h3 className="font-display text-xl font-semibold text-brand-navy mb-6 flex items-center gap-2"><User className="h-5 w-5 text-brand-amber" /> İletişim Bilgileriniz</h3>
                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-1.5">Ad Soyad *</label>
                  <input type="text" required value={form.name} onChange={e=>update('name',e.target.value)} placeholder="Adınız Soyadınız" className="w-full px-4 py-3 rounded-xl border border-border-default text-sm focus:outline-none focus:border-brand-navy/40 focus:ring-2 focus:ring-brand-navy/5 transition-all " />
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-text-secondary mb-1.5">Telefon *</label>
                    <input type="tel" required value={form.phone} onChange={e=>update('phone',e.target.value)} placeholder="+90 5__ ___ __ __" className="w-full px-4 py-3 rounded-xl border border-border-default text-sm focus:outline-none focus:border-brand-navy/40 focus:ring-2 focus:ring-brand-navy/5 transition-all " />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text-secondary mb-1.5">E-posta</label>
                    <input type="email" value={form.email} onChange={e=>update('email',e.target.value)} placeholder="ornek@email.com" className="w-full px-4 py-3 rounded-xl border border-border-default text-sm focus:outline-none focus:border-brand-navy/40 focus:ring-2 focus:ring-brand-navy/5 transition-all " />
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <h3 className="font-display text-xl font-semibold text-brand-navy mb-6 flex items-center gap-2"><PawPrint className="h-5 w-5 text-brand-amber" /> Dostunuzun Bilgileri</h3>
                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-1.5">Dostunuzun Adı *</label>
                  <input type="text" required value={form.petName} onChange={e=>update('petName',e.target.value)} placeholder="Örn: Pamuk" className="w-full px-4 py-3 rounded-xl border border-border-default text-sm focus:outline-none focus:border-brand-navy/40 focus:ring-2 focus:ring-brand-navy/5 transition-all " />
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-text-secondary mb-1.5">Tür *</label>
                    <div className="grid grid-cols-3 gap-2">
                      {[{v:'Köpek',i:Dog},{v:'Kedi',i:Cat},{v:'Diğer',i:HelpCircle}].map(t => (
                        <button key={t.v} type="button" onClick={()=>update('petType',t.v)} className={`flex items-center justify-center gap-2 py-3 rounded-xl border-2 text-sm font-medium transition-all  ${form.petType===t.v ? 'border-brand-navy bg-brand-navy/5 text-brand-navy' : 'border-border-default text-text-muted hover:border-brand-navy/20'}`}><t.i className="h-4 w-4" />{t.v}</button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text-secondary mb-1.5">Irk</label>
                    <input type="text" value={form.petBreed} onChange={e=>update('petBreed',e.target.value)} placeholder="Örn: Golden Retriever" className="w-full px-4 py-3 rounded-xl border border-border-default text-sm focus:outline-none focus:border-brand-navy/40 focus:ring-2 focus:ring-brand-navy/5 transition-all " />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-1.5">Hizmet Türü *</label>
                  <select required value={form.service} onChange={e=>update('service',e.target.value)} className="w-full px-4 py-3 rounded-xl border border-border-default text-sm bg-white focus:outline-none focus:border-brand-navy/40 focus:ring-2 focus:ring-brand-navy/5 transition-all ">
                    <option value="">Seçiniz</option>
                    {services.map(s=><option key={s}>{s}</option>)}
                  </select>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-4">
                <h3 className="font-display text-xl font-semibold text-brand-navy mb-6 flex items-center gap-2"><Calendar className="h-5 w-5 text-brand-amber" /> Randevu Zamanı</h3>
                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-3">Tarih Seçin *</label>
                  <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
                    {dates.map(d => {
                      const ds = d.toLocaleDateString('tr-TR',{weekday:'short',day:'numeric',month:'short'});
                      const vs = d.toISOString().split('T')[0];
                      return (
                        <button key={vs} type="button" onClick={()=>update('date',vs)} className={`py-3 rounded-xl border-2 text-xs font-medium transition-all  ${form.date===vs ? 'border-brand-navy bg-brand-navy/5 text-brand-navy' : 'border-border-default text-text-muted hover:border-brand-navy/20'}`}>
                          {ds}
                        </button>
                      );
                    })}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-3 mt-4">Saat Seçin *</label>
                  <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
                    {times.map(t => (
                      <button key={t} type="button" onClick={()=>update('time',t)} className={`py-2.5 rounded-xl border-2 text-xs font-medium transition-all  ${form.time===t ? 'border-brand-navy bg-brand-navy/5 text-brand-navy' : 'border-border-default text-text-muted hover:border-brand-navy/20'}`}>
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-1.5 mt-4">Ek Not</label>
                  <textarea rows={3} value={form.note} onChange={e=>update('note',e.target.value)} placeholder="Eklemek istediğiniz bir şey var mı?" className="w-full px-4 py-3 rounded-xl border border-border-default text-sm focus:outline-none focus:border-brand-navy/40 focus:ring-2 focus:ring-brand-navy/5 transition-all resize-none " />
                </div>
              </div>
            )}

            {/* Navigation */}
            <div className="flex items-center justify-between mt-8 pt-6 border-t border-border-subtle">
              {step > 1 ? (
                <button type="button" onClick={()=>setStep(step-1)} className="text-sm font-medium text-text-muted hover:text-brand-navy transition-colors ">← Geri</button>
              ) : <div />}
              <button type="submit" disabled={sending} className="px-8 py-3 rounded-full bg-brand-navy text-white font-display font-medium hover:bg-brand-navy/90 hover:shadow-lg hover:shadow-brand-navy/20 transition-all disabled:opacity-70  flex items-center gap-2">
                {sending ? <><div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Gönderiliyor...</> : step === 3 ? <><CheckCircle2 className="h-4 w-4" /> Randevu Talebi Gönder</> : 'Devam →'}
              </button>
            </div>
          </form>
        </ScrollReveal>
      </div>
    </section>
  );
}

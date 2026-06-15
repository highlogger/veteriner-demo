'use client';
import Link from 'next/link';
import { PawPrint, Phone, Mail, MapPin, Clock, Instagram, Facebook, Twitter, Youtube, Heart } from 'lucide-react';

const LINKS = {
  'Hızlı Erişim': [{ l: 'Anasayfa', h: '/' }, { l: 'Hizmetlerimiz', h: '/hizmetler' }, { l: 'Ekibimiz', h: '/ekibimiz' }, { l: 'Galeri', h: '/galeri' }],
  'Hizmetler': [{ l: 'Muayene & Tedavi', h: '/hizmetler' }, { l: 'Cerrahi Operasyon', h: '/hizmetler' }, { l: 'Aşılama', h: '/hizmetler' }, { l: 'Pet Kuaför', h: '/hizmetler' }],
  'Kurumsal': [{ l: 'Hakkımızda', h: '/ekibimiz' }, { l: 'İletişim', h: '/iletisim' }, { l: 'KVKK', h: '/kvkk' }, { l: 'Çerez Politikası', h: '/cerez-politikasi' }],
};

const SOCIAL = [{ i: Instagram, h: '#', l: 'Instagram' }, { i: Facebook, h: '#', l: 'Facebook' }, { i: Twitter, h: '#', l: 'Twitter' }, { i: Youtube, h: '#', l: 'Youtube' }];

const INFO = [
  { i: Phone, t: '+90 (212) 555 01 23', s: 'text-brand-sage' },
  { i: Mail, t: 'info@paticare.com.tr', s: 'text-brand-sage' },
  { i: MapPin, t: 'Bağdat Cad. No:123, Kadıköy/İstanbul', s: 'text-brand-sage' },
  { i: Clock, t: 'Hafta içi: 09:00-20:00 | Cmt: 10:00-18:00 | Pazar: 10:00-16:00', s: 'text-brand-amber' },
];

export function Footer() {
  return (
    <footer className="relative bg-surface-dark text-white overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-sage/30 to-transparent" />
      <div className="absolute top-20 right-10 w-96 h-96 bg-brand-navy/30 rounded-full blur-3xl opacity-30" />
      <div className="absolute bottom-20 left-10 w-72 h-72 bg-brand-amber/10 rounded-full blur-3xl opacity-20" />

      <div className="container-custom relative z-10 pt-20 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2.5 mb-5 group">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-amber text-white shadow-lg shadow-brand-amber/20 group-hover:scale-105 transition-all">
                <PawPrint className="h-5 w-5" />
              </div>
              <div className="flex flex-col">
                <span className="font-display text-xl font-semibold">PatiCare</span>
                <span className="text-[10px] text-white/50 tracking-wider uppercase">Veteriner Kliniği</span>
              </div>
            </Link>
            <p className="text-white/50 text-sm leading-relaxed max-w-xs mb-6">Dostlarınızın sağlığı için 2010&apos;dan beri buradayız. Uzman veteriner kadromuzla 7/24 hizmetinizdeyiz.</p>
            <div className="space-y-3">
              {INFO.map((item) => (
                <div key={item.t} className="flex items-start gap-3 text-white/50 text-sm">
                  <item.i className={`h-4 w-4 ${item.s} shrink-0 mt-0.5`} />
                  <span>{item.t}</span>
                </div>
              ))}
            </div>
          </div>
          {/* Link columns */}
          {Object.entries(LINKS).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-display text-sm font-semibold mb-4 text-white/90">{title}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.l}><Link href={link.h} className="text-sm text-white/50 hover:text-brand-sage transition-colors duration-200 ">{link.l}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <p className="text-white/40 text-sm flex items-center gap-1.5">© {new Date().getFullYear()} PatiCare Veteriner Kliniği. <span className="inline-flex items-center gap-1 text-brand-amber/60"><Heart className="h-3 w-3 fill-current" /> ile</span></p>
          <div className="flex items-center gap-2">
            {SOCIAL.map((s) => (
              <a key={s.l} href={s.h} target="_blank" rel="noopener noreferrer" className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-white/50 hover:text-brand-sage hover:border-brand-sage/30 hover:bg-brand-sage/5 transition-all " aria-label={s.l}>
                <s.i className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

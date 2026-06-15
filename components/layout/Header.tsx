'use client';
import { useState, useEffect, useCallback } from 'react';
import { Menu, X, Phone, PawPrint } from 'lucide-react';
import { cn } from '@/lib/utils';
import { MagneticButton } from '@/components/ui/MagneticButton';
import Link from 'next/link';

const NAV = [
  { label: 'Anasayfa', href: '/' },
  { label: 'Hizmetler', href: '/hizmetler' },
  { label: 'Ekibimiz', href: '/ekibimiz' },
  { label: 'Galeri', href: '/galeri' },
  { label: 'İletişim', href: '/iletisim' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [visible, setVisible] = useState(true);
  const lastY = useState(0);

  const hs = useCallback(() => {
    const cy = window.scrollY;
    setScrolled(cy > 20);
    setVisible(cy < lastY[0] || cy < 100);
    lastY[0] = cy;
  }, []);

  useEffect(() => { window.addEventListener('scroll', hs, { passive: true }); return () => window.removeEventListener('scroll', hs); }, [hs]);
  useEffect(() => { document.body.style.overflow = mobile ? 'hidden' : ''; }, [mobile]);

  return (
    <>
      <header className={cn('fixed top-0 left-0 right-0 z-[9999] transition-all duration-500', scrolled ? 'bg-white/80 backdrop-blur-xl border-b border-border-subtle shadow-sm' : 'bg-transparent', visible ? 'translate-y-0' : '-translate-y-full')}>
        <div className="container-custom">
          <nav className="flex items-center justify-between h-18 md:h-20">
            <Link href="/" className="flex items-center gap-2.5 group ">
              <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-brand-navy text-white shadow-lg shadow-brand-navy/20 transition-all duration-300 group-hover:bg-brand-amber group-hover:scale-105">
                <PawPrint className="h-5 w-5" />
              </div>
              <div className="flex flex-col">
                <span className="font-display text-xl font-semibold leading-none tracking-tight text-brand-navy">PatiCare</span>
                <span className="text-[10px] leading-tight text-text-muted tracking-wider uppercase">Veteriner Kliniği</span>
              </div>
            </Link>

            <div className="hidden lg:flex items-center gap-1">
              {NAV.map((l) => (
                <Link key={l.href} href={l.href} className="relative px-4 py-2 text-sm font-medium text-text-secondary rounded-full transition-colors hover:text-brand-navy hover:bg-brand-navy/5 ">
                  {l.label}
                </Link>
              ))}
            </div>

            <div className="hidden lg:flex items-center gap-3">
              <a href="tel:+902125550123" className="flex items-center gap-1.5 text-sm font-medium text-brand-navy hover:text-brand-amber transition-colors ">
                <Phone className="h-4 w-4" /> 7/24 Acil
              </a>
              <MagneticButton variant="primary" size="sm" href="/randevu">
                <PawPrint className="h-4 w-4" /> Randevu Al
              </MagneticButton>
            </div>

            <button onClick={() => setMobile(!mobile)} className="lg:hidden relative z-50 flex h-10 w-10 items-center justify-center rounded-full bg-white border border-border-default text-brand-navy " aria-label="Menü">
              {mobile ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </nav>
        </div>
      </header>

      {/* Mobile fullscreen menu */}
      <div className={cn('fixed inset-0 z-[9998] bg-brand-navy flex flex-col items-center justify-center transition-all duration-500 lg:hidden', mobile ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none')}>
        <div className="absolute inset-0 grid-pattern opacity-10" />
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-brand-sage/20 rounded-full blur-3xl" />
        <nav className="relative z-10 flex flex-col items-center gap-6">
          {NAV.map((l, i) => (
            <Link key={l.href} href={l.href} onClick={() => setMobile(false)} className="text-2xl font-display text-white/80 hover:text-white transition-all duration-300 hover:scale-105 " style={{ transitionDelay: mobile ? `${i*80}ms` : '0ms', transform: mobile ? 'translateY(0)' : 'translateY(20px)', opacity: mobile ? 1 : 0 }}>
              {l.label}
            </Link>
          ))}
          <div className="mt-8" style={{ transitionDelay: mobile ? `${NAV.length*80}ms` : '0ms', transform: mobile ? 'translateY(0)' : 'translateY(20px)', opacity: mobile ? 1 : 0 }}>
            <MagneticButton variant="primary" size="lg" href="/randevu"><PawPrint className="h-5 w-5" /> Randevu Al</MagneticButton>
          </div>
        </nav>
      </div>
    </>
  );
}

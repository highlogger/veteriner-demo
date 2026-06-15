'use client';
import { useEffect, useState, useCallback } from 'react';
import { ArrowUp } from 'lucide-react';

export function ScrollToTop() {
  const [v, setV] = useState(false);
  useEffect(() => { const h = () => setV(window.scrollY > 600); window.addEventListener('scroll', h, { passive: true }); return () => window.removeEventListener('scroll', h); }, []);
  return (
    <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className={`fixed bottom-8 right-8 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-brand-navy text-white shadow-premium transition-all duration-500 hover:bg-brand-amber hover:scale-110 ${v ? 'translate-y-0 opacity-100' : 'translate-y-16 opacity-0 pointer-events-none'}`} aria-label="Sayfa başına dön">
      <ArrowUp className="h-5 w-5" />
    </button>
  );
}

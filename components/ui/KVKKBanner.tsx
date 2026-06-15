'use client';
import { useState, useEffect } from 'react';
import { Cookie } from 'lucide-react';

export function KVKKBanner() {
  const [v, setV] = useState(false);
  useEffect(() => { if (!localStorage.getItem('kvkk-consent')) setV(true); }, []);
  if (!v) return null;
  const accept = () => { localStorage.setItem('kvkk-consent', 'accepted'); setV(false); };
  const reject = () => { localStorage.setItem('kvkk-consent', 'rejected'); setV(false); };
  return (
    <div className="fixed bottom-0 left-0 right-0 z-[99998] animate-slide-up">
      <div className="mx-4 mb-4 max-w-lg md:mx-8 lg:mx-auto">
        <div className="glass-card rounded-2xl p-5 shadow-premium-lg">
          <div className="flex items-start gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-navy/10"><Cookie className="h-5 w-5 text-brand-navy" /></div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-text-secondary leading-relaxed">Deneyiminizi iyileştirmek için çerez kullanıyoruz. <a href="/kvkk" className="text-brand-navy underline hover:text-brand-amber">KVKK Aydınlatma Metni</a> ve <a href="/cerez-politikasi" className="text-brand-navy underline hover:text-brand-amber">Çerez Politikası</a>.</p>
              <div className="mt-3 flex gap-3">
                <button onClick={accept} className="rounded-full bg-brand-navy px-5 py-2 text-sm font-medium text-white hover:bg-brand-navy/90 transition-all ">Kabul Et</button>
                <button onClick={reject} className="rounded-full border border-border-default px-5 py-2 text-sm font-medium text-text-secondary hover:bg-white transition-all ">Reddet</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

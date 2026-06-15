'use client';
import { useRef, useState, useCallback, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface Props { children: ReactNode; className?: string; href?: string; onClick?: () => void; variant?: 'primary' | 'secondary' | 'outline' | 'ghost'; size?: 'sm' | 'md' | 'lg'; type?: 'button' | 'submit'; disabled?: boolean; }

const vs = { primary: 'bg-brand-amber text-white shadow-lg shadow-brand-amber/20 hover:shadow-xl hover:shadow-brand-amber/30 hover:bg-brand-amber/90', secondary: 'bg-brand-navy text-white shadow-lg shadow-brand-navy/20 hover:shadow-xl hover:shadow-brand-navy/30', outline: 'border-2 border-brand-navy/20 text-brand-navy hover:border-brand-navy hover:bg-brand-navy/5', ghost: 'text-brand-navy hover:bg-brand-navy/5' };
const ss = { sm: 'px-5 py-2.5 text-sm', md: 'px-8 py-3.5 text-base', lg: 'px-10 py-4 text-lg' };

export function MagneticButton({ children, className, href, onClick, variant = 'primary', size = 'md', type = 'button', disabled }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [hover, setHover] = useState(false);

  const mm = useCallback((e: React.MouseEvent) => { if (!ref.current || disabled) return; const r = ref.current.getBoundingClientRect(); setPos({ x: (e.clientX - r.left - r.width/2) * 0.3, y: (e.clientY - r.top - r.height/2) * 0.3 }); }, [disabled]);
  const ml = useCallback(() => { setPos({ x: 0, y: 0 }); setHover(false); }, []);

  const content = (
    <div ref={ref} data-magnetic className={cn('relative inline-flex items-center justify-center gap-2 rounded-full font-display font-medium transition-all duration-300  select-none', vs[variant], ss[size], disabled && 'opacity-50 pointer-events-none', className)} style={{ transform: `translate(${pos.x}px, ${pos.y}px)`, transition: hover ? 'transform 0.15s cubic-bezier(0.19,1,0.22,1)' : 'transform 0.5s cubic-bezier(0.19,1,0.22,1), box-shadow 0.3s, background-color 0.3s' }}
      onMouseMove={mm} onMouseLeave={ml} onMouseEnter={() => setHover(true)} onClick={onClick}>
      {children}
    </div>
  );

  if (href) return <a href={href} className="inline-block ">{content}</a>;
  return <button type={type} disabled={disabled} className="inline-block  bg-transparent border-0 p-0">{content}</button>;
}

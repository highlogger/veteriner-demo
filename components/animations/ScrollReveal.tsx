'use client';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface Props { children: ReactNode; className?: string; direction?: 'up'|'down'|'left'|'right'; delay?: number; }

export function ScrollReveal({ children, className, direction='up', delay=0 }: Props) {
  const [v, setV] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    // rootMargin: 150px = element daha ekrana girmeden 150px önce tetiklenir
    const ob = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setV(true); ob.unobserve(el); } }, { threshold: 0, rootMargin: '0px 0px 150px 0px' });
    ob.observe(el); return () => ob.unobserve(el);
  }, []);
  const dirs = { up: 'translate-y-3', down: '-translate-y-3', left: 'translate-x-3', right: '-translate-x-3' };
  return (
    <div ref={ref} className={cn(className)} style={{
      opacity: v ? 1 : 0, transform: v ? 'none' : dirs[direction],
      transition: `opacity 0.3s cubic-bezier(0.19,1,0.22,1), transform 0.3s cubic-bezier(0.19,1,0.22,1)`,
      transitionDelay: `${delay}s`
    }}>{children}</div>
  );
}

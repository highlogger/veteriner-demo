'use client';
import { useEffect, useRef, useState, useCallback } from 'react';

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0 });
  const target = useRef({ x: 0, y: 0 });
  const [isPointer, setIsPointer] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const rafRef = useRef(0);

  const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

  const animate = useCallback(() => {
    pos.current.x = lerp(pos.current.x, target.current.x, 0.12);
    pos.current.y = lerp(pos.current.y, target.current.y, 0.12);
    if (cursorRef.current) cursorRef.current.style.transform = `translate(${pos.current.x}px, ${pos.current.y}px) translate(-50%, -50%)`;
    if (dotRef.current) dotRef.current.style.transform = `translate(${pos.current.x}px, ${pos.current.y}px) translate(-50%, -50%)`;
    rafRef.current = requestAnimationFrame(animate);
  }, []);

  useEffect(() => {
    const hasCoarse = window.matchMedia('(pointer: coarse)').matches;
    const hasFine = window.matchMedia('(any-pointer: fine)').matches;
    if (hasCoarse && !hasFine) { setDisabled(true); return; }

    target.current = { x: window.innerWidth / 2, y: window.innerHeight / 2 };

    const mm = (e: MouseEvent) => { target.current = { x: e.clientX, y: e.clientY }; setIsHidden(false); };
    const ml = () => setIsHidden(true);
    const me = () => setIsHidden(false);
    const pd = () => {
      const h = document.querySelector(':hover');
      if (h) {
        const s = window.getComputedStyle(h);
        setIsPointer(s.cursor === 'pointer' || ['A','BUTTON','INPUT','SELECT','TEXTAREA'].includes(h.tagName) || !!h.closest('[data-magnetic]'));
      }
    };

    window.addEventListener('mousemove', mm, { passive: true });
    window.addEventListener('mousemove', pd, { passive: true });
    document.addEventListener('mouseleave', ml);
    document.addEventListener('mouseenter', me);
    rafRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', mm);
      window.removeEventListener('mousemove', pd);
      document.removeEventListener('mouseleave', ml);
      document.removeEventListener('mouseenter', me);
      cancelAnimationFrame(rafRef.current);
    };
  }, [animate]);

  if (disabled) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-[99999]" aria-hidden="true">
      {/* Dış halka — beyaz tonlu, her arkaplanda gözükür */}
      <div ref={cursorRef} className="fixed top-0 left-0 rounded-full transition-all duration-300"
        style={{
          width: isPointer ? '48px' : '34px',
          height: isPointer ? '48px' : '34px',
          border: `2px solid ${isPointer ? '#E8784A' : 'rgba(255,255,255,0.55)'}`,
          backgroundColor: isPointer ? 'rgba(232,120,74,0.08)' : 'rgba(255,255,255,0.06)',
          boxShadow: isPointer
            ? '0 0 16px rgba(232,120,74,0.25), inset 0 0 0 1px rgba(0,0,0,0.05)'
            : '0 0 0 1px rgba(0,0,0,0.1), inset 0 0 0 1px rgba(0,0,0,0.04)',
          opacity: isHidden ? 0 : 1,
        }}
      />
      {/* İç nokta — beyaz + dış glow, koyu arkaplanda kaybolmaz */}
      <div ref={dotRef} className="fixed top-0 left-0 rounded-full transition-all duration-200"
        style={{
          width: '5px',
          height: '5px',
          backgroundColor: isPointer ? '#E8784A' : '#ffffff',
          boxShadow: isPointer
            ? '0 0 14px rgba(232,120,74,0.6), 0 0 0 1px rgba(0,0,0,0.08)'
            : '0 0 0 1px rgba(0,0,0,0.15), 0 0 10px rgba(255,255,255,0.5)',
          opacity: isHidden ? 0 : 1,
        }}
      />
    </div>
  );
}

'use client';
import { useEffect, useRef, useCallback } from 'react';

interface P { x: number; y: number; vx: number; vy: number; size: number; opacity: number; targetOp: number; rot: number; rotSpd: number; color: string; }

const COLORS = ['rgba(27,77,92,0.12)', 'rgba(126,200,164,0.1)', 'rgba(232,120,74,0.07)', 'rgba(49,133,156,0.09)'];

function drawPaw(ctx: CanvasRenderingContext2D, x: number, y: number, s: number, r: number) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(r);
  const sz = s * 0.55;
  // Main pad
  ctx.beginPath(); ctx.arc(0, sz*0.3, sz*0.4, 0, Math.PI*2); ctx.fill();
  // Toe pads
  ctx.beginPath(); ctx.arc(-sz*0.4, -sz*0.38, sz*0.2, 0, Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.arc(0, -sz*0.6, sz*0.2, 0, Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.arc(sz*0.4, -sz*0.38, sz*0.2, 0, Math.PI*2); ctx.fill();
  ctx.restore();
}

export function PawParticles() {
  const ref = useRef<HTMLCanvasElement>(null);
  const psRef = useRef<P[]>([]);
  const mouseRef = useRef({ x: -1000, y: -1000 });
  const rafRef = useRef(0);

  const init = useCallback((w: number, h: number) => {
    const c = Math.min(Math.floor((w*h)/18000), 70);
    psRef.current = Array.from({ length: c }, () => ({
      x: Math.random()*w, y: Math.random()*h, vx: (Math.random()-0.5)*0.25, vy: (Math.random()-0.5)*0.25,
      size: Math.random()*18+5, opacity: 0, targetOp: Math.random()*0.45+0.08, rot: Math.random()*Math.PI*2, rotSpd: (Math.random()-0.5)*0.002, color: COLORS[Math.floor(Math.random()*COLORS.length)]
    }));
  }, []);

  useEffect(() => {
    const c = ref.current; if (!c) return;
    const ctx = c.getContext('2d'); if (!ctx) return;
    const resize = () => {
      const dpr = window.devicePixelRatio||1; const r = c.getBoundingClientRect();
      c.width = r.width*dpr; c.height = r.height*dpr; ctx.scale(dpr,dpr);
      c.style.width = r.width+'px'; c.style.height = r.height+'px';
      if (!psRef.current.length) init(r.width, r.height);
    }; resize();
    window.addEventListener('resize', resize);
    const mm = (e: MouseEvent) => { const r = c.getBoundingClientRect(); mouseRef.current = { x: e.clientX-r.left, y: e.clientY-r.top }; };
    window.addEventListener('mousemove', mm, { passive: true });

    let lt = 0;
    const anim = (t: number) => {
      const dt = lt ? (t-lt)/16.67 : 1; lt = t;
      const r = c.getBoundingClientRect(); const w = r.width; const h = r.height;
      ctx.clearRect(0,0,w,h);
      psRef.current.forEach(p => {
        p.x += p.vx*dt; p.y += p.vy*dt;
        if (p.x<-20) p.x=w+20; if (p.x>w+20) p.x=-20; if (p.y<-20) p.y=h+20; if (p.y>h+20) p.y=-20;
        const dx = mouseRef.current.x - p.x; const dy = mouseRef.current.y - p.y;
        const dist = Math.sqrt(dx*dx+dy*dy);
        if (dist<180) { const f = (1-dist/180)*0.015; p.vx -= dx*f*0.08; p.vy -= dy*f*0.08; }
        p.vx *= 0.999; p.vy *= 0.999;
        const spd = Math.sqrt(p.vx*p.vx+p.vy*p.vy); if (spd>0.7) { p.vx = (p.vx/spd)*0.7; p.vy = (p.vy/spd)*0.7; }
        p.opacity += (p.targetOp-p.opacity)*0.02; p.rot += p.rotSpd*dt;
        ctx.fillStyle = p.color; ctx.globalAlpha = p.opacity;
        drawPaw(ctx, p.x, p.y, p.size, p.rot);
        ctx.globalAlpha = 1;
      });
      rafRef.current = requestAnimationFrame(anim);
    };
    rafRef.current = requestAnimationFrame(anim);
    return () => { window.removeEventListener('resize',resize); window.removeEventListener('mousemove',mm); cancelAnimationFrame(rafRef.current); };
  }, [init]);

  return <canvas ref={ref} className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true" />;
}

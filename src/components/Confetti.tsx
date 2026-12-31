import { useEffect, useRef } from 'react';

const COLORS = ['#FF7A59', '#FFD447', '#2CC4AE', '#FF5C8A', '#5BC8F5', '#FFB627', '#FFFFFF'];

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rot: number;
  vr: number;
  color: string;
  shape: 'rect' | 'circle';
  life: number;
};

/** A small in-browser confetti burst on a canvas. No images, no libraries. */
export function Confetti({ burst }: { burst: number }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (burst <= 0) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = window.innerWidth;
    const h = window.innerHeight;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    const count = reduced ? 24 : 96;
    const particles: Particle[] = [];
    for (let i = 0; i < count; i++) {
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * 2.2;
      const speed = 7 + Math.random() * 10;
      particles.push({
        x: w / 2 + (Math.random() - 0.5) * w * 0.3,
        y: h * 0.42 + (Math.random() - 0.5) * 60,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: 7 + Math.random() * 8,
        rot: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 0.3,
        color: COLORS[i % COLORS.length],
        shape: Math.random() < 0.35 ? 'circle' : 'rect',
        life: 0,
      });
    }

    let raf = 0;
    let last = performance.now();
    const maxLife = 1900;

    const frame = (now: number) => {
      const dt = Math.min(34, now - last) / 16.67;
      last = now;
      ctx.clearRect(0, 0, w, h);
      let alive = false;
      for (const p of particles) {
        p.life += dt * 16.67;
        if (p.life > maxLife) continue;
        alive = true;
        p.vy += 0.42 * dt;
        p.vx *= 0.995;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.rot += p.vr * dt;
        const fade = Math.max(0, 1 - Math.max(0, p.life - 900) / 1000);
        ctx.save();
        ctx.globalAlpha = fade;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        if (p.shape === 'circle') {
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.55, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.roundRect(-p.size / 2, -p.size / 3, p.size, (p.size * 2) / 3, 2);
          ctx.fill();
        }
        ctx.restore();
      }
      if (alive) {
        raf = requestAnimationFrame(frame);
      } else {
        ctx.clearRect(0, 0, w, h);
      }
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [burst]);

  return <canvas ref={canvasRef} className="confetti" aria-hidden="true" />;
}

import { useEffect, useRef } from 'react';

// Фон «поле точек»: ровная сетка точек мягко дышит волной,
// а возле курсора точки расступаются и загораются жёлтым цветом Enactus.
const GAP = 24;          // расстояние между точками
const RADIUS = 150;      // радиус влияния курсора
const PUSH = 16;         // насколько точки расступаются
const GOLD = '224, 169, 26';

export default function DotField() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w, h, raf = 0, t = 0;
    const mouse = { x: -1e4, y: -1e4, tx: -1e4, ty: -1e4, power: 0, target: 0 };

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth; h = window.innerHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      canvas.style.width = `${w}px`; canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function draw() {
      if (!reduced) t += 1;
      mouse.x += (mouse.tx - mouse.x) * 0.08; mouse.y += (mouse.ty - mouse.y) * 0.08;
      mouse.power += (mouse.target - mouse.power) * 0.05;
      const rgb = getComputedStyle(document.documentElement).getPropertyValue('--net-rgb').trim() || '22,24,28';
      const offset = (window.scrollY * 0.2) % GAP; // точки чуть смещаются при прокрутке
      ctx.clearRect(0, 0, w, h);
      for (let y = GAP / 2 - offset; y < h + GAP; y += GAP) {
        for (let x = GAP / 2; x < w + GAP; x += GAP) {
          const wave = Math.sin(x * 0.012 + t * 0.012) * Math.cos(y * 0.014 + t * 0.009);
          const dx = x - mouse.x, dy = y - mouse.y, d = Math.hypot(dx, dy) || 1;
          const f = Math.max(0, 1 - d / RADIUS) * mouse.power;
          const ease = f * f * (3 - 2 * f);
          const px = x + (dx / d) * ease * PUSH;
          const py = y + (dy / d) * ease * PUSH + wave * 1.6;
          const r = 1 + wave * 0.25 + ease * 1.4;
          if (ease > 0.02) {
            ctx.fillStyle = `rgba(${GOLD}, ${0.25 + ease * 0.65})`;
          } else {
            ctx.fillStyle = `rgba(${rgb}, ${0.13 + wave * 0.05})`;
          }
          ctx.beginPath(); ctx.arc(px, py, r, 0, Math.PI * 2); ctx.fill();
        }
      }
      raf = requestAnimationFrame(draw);
    }

    const onMove = (e) => {
      mouse.tx = e.clientX; mouse.ty = e.clientY; mouse.target = 1;
      if (mouse.x < -5000) { mouse.x = e.clientX; mouse.y = e.clientY; }
    };
    const onLeave = () => { mouse.target = 0; };
    const onVis = () => { cancelAnimationFrame(raf); if (!document.hidden) raf = requestAnimationFrame(draw); };

    resize(); raf = requestAnimationFrame(draw);
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onMove);
    document.documentElement.addEventListener('pointerleave', onLeave);
    document.addEventListener('visibilitychange', onVis);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  return <canvas ref={canvasRef} className="network-bg" aria-hidden="true" />;
}

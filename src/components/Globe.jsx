import { useEffect, useRef } from 'react';
import { CITIES, LAND } from './globeData.js';

// Вращающийся ночной глобус: материки из золотых точек, огни городов
// и светящиеся оранжевые дуги-связи между городами (как в ролике).
const TILT = 0.38;          // наклон оси, радианы
const SPIN = 0.06;          // скорость вращения, рад/с
const BISHKEK = [74.6, 42.9];
const DEG = Math.PI / 180;

// пары городов для дуг: из Бишкека во все стороны + несколько дальних связей
const CITY_LIST = [];
for (let i = 0; i < CITIES.length; i += 2) CITY_LIST.push([CITIES[i], CITIES[i + 1]]);

function pickArcs() {
  const idx = (lon, lat) => CITY_LIST.findIndex(([a, b]) => Math.abs(a - lon) < 0.6 && Math.abs(b - lat) < 0.6);
  const hub = idx(...BISHKEK);
  const pairs = [];
  const far = [0, 11, 12, 16, 22, 26, 33, 34, 35, 36, 38, 42, 7, 20];
  for (const j of far) if (j !== hub && CITY_LIST[j]) pairs.push([hub, j]);
  pairs.push([0, 11], [11, 33], [7, 13], [36, 42], [26, 38], [16, 21], [12, 34]);
  return pairs.filter(([a, b]) => a >= 0 && CITY_LIST[a] && CITY_LIST[b] && a !== b);
}

function toVec(lon, lat) {
  const l = lon * DEG, p = lat * DEG;
  return [Math.cos(p) * Math.sin(l), Math.sin(p), Math.cos(p) * Math.cos(l)];
}

export default function Globe({ className = '' }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const land = [];
    for (let i = 0; i < LAND.length; i += 3) land.push([...toVec(LAND[i], LAND[i + 1]), LAND[i + 2]]);
    const cities = [];
    for (let i = 0; i < CITIES.length; i += 2) cities.push(toVec(CITIES[i], CITIES[i + 1]));
    const arcs = pickArcs().map(([a, b], k) => ({ a: cities[a], b: cities[b], delay: k * 0.55 }));
    let size, R, cx, cy, raf = 0;
    const start = performance.now();

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      size = canvas.clientWidth;
      canvas.width = size * dpr; canvas.height = size * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      R = size * 0.4; cx = size / 2; cy = size / 2;
    }

    // поворот вокруг оси Y (вращение) и наклон вокруг X
    function project([x, y, z], rot, lift = 1) {
      const cr = Math.cos(rot), sr = Math.sin(rot);
      const x1 = x * cr + z * sr, z1 = -x * sr + z * cr;
      const ct = Math.cos(TILT), st = Math.sin(TILT);
      const y2 = y * ct - z1 * st, z2 = y * st + z1 * ct;
      return [cx + x1 * R * lift, cy - y2 * R * lift, z2];
    }

    function slerp(a, b, t) {
      const dot = Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]));
      const om = Math.acos(dot); if (om < 1e-4) return a;
      const s0 = Math.sin((1 - t) * om) / Math.sin(om), s1 = Math.sin(t * om) / Math.sin(om);
      return [a[0] * s0 + b[0] * s1, a[1] * s0 + b[1] * s1, a[2] * s0 + b[2] * s1];
    }

    function draw(now) {
      const time = reduced ? 4 : (now - start) / 1000;
      const rot = -1.25 - time * SPIN; // стартуем с видом на Евразию
      ctx.clearRect(0, 0, size, size);

      // свечение атмосферы
      const atm = ctx.createRadialGradient(cx, cy, R * 0.92, cx, cy, R * 1.22);
      atm.addColorStop(0, 'rgba(90,170,255,0.45)'); atm.addColorStop(0.35, 'rgba(70,140,255,0.16)'); atm.addColorStop(1, 'rgba(70,140,255,0)');
      ctx.fillStyle = atm; ctx.beginPath(); ctx.arc(cx, cy, R * 1.22, 0, Math.PI * 2); ctx.fill();
      // океан
      const sea = ctx.createRadialGradient(cx - R * 0.35, cy - R * 0.4, R * 0.1, cx, cy, R);
      sea.addColorStop(0, '#1b3a66'); sea.addColorStop(0.55, '#0d2246'); sea.addColorStop(1, '#050d1f');
      ctx.fillStyle = sea; ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fill();

      // суша — золотые точки, темнее к краю
      for (const p of land) {
        const [x, y, z] = project(p, rot);
        if (z <= 0) continue;
        const lvl = p[3];
        const a = (0.25 + 0.75 * z) * (lvl === 2 ? 1 : lvl === 1 ? 0.75 : 0.5);
        ctx.fillStyle = lvl === 2 ? `rgba(255,214,120,${a})` : `rgba(214,170,90,${a})`;
        const s = (lvl === 2 ? 2.1 : 1.6) * (0.6 + 0.4 * z) * (R / 220);
        ctx.fillRect(x - s / 2, y - s / 2, s, s);
      }

      ctx.globalCompositeOperation = 'lighter';
      // огни городов
      cities.forEach((c, i) => {
        const [x, y, z] = project(c, rot);
        if (z <= 0.05) return;
        const pulse = 0.7 + 0.3 * Math.sin(time * 2 + i);
        const r = R * 0.045 * pulse;
        const g = ctx.createRadialGradient(x, y, 0, x, y, r);
        g.addColorStop(0, `rgba(255,240,200,${0.9 * z})`); g.addColorStop(0.3, `rgba(255,180,70,${0.5 * z})`); g.addColorStop(1, 'rgba(255,140,40,0)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
      });

      // дуги-связи: бегущая светящаяся «комета» и тающий след
      const CYCLE = 9;
      for (const arc of arcs) {
        const t0 = ((time - arc.delay) % CYCLE + CYCLE) % CYCLE;
        const grow = Math.min(1, t0 / 1.8);           // дуга прорисовывается
        const fade = t0 < 6 ? 1 : Math.max(0, 1 - (t0 - 6) / 2); // потом тает
        if (fade <= 0) continue;
        const dot = arc.a[0] * arc.b[0] + arc.a[1] * arc.b[1] + arc.a[2] * arc.b[2];
        const height = 0.06 + 0.22 * Math.acos(Math.max(-1, Math.min(1, dot))) / Math.PI;
        const N = 48, steps = Math.max(2, Math.round(N * grow));
        let prev = null;
        for (let i = 0; i <= steps; i++) {
          const t = i / N;
          const v = slerp(arc.a, arc.b, t);
          const lift = 1 + height * Math.sin(Math.PI * t);
          const p = project(v, rot, lift);
          if (prev && (p[2] > -0.15 || prev[2] > -0.15)) {
            const vis = Math.max(0, Math.min(1, (Math.min(p[2], prev[2]) + 0.15) * 3));
            const head = grow < 1 ? Math.max(0, 1 - (steps - i) / 10) : 0;
            ctx.strokeStyle = `rgba(255,${Math.round(150 + 60 * head)},${Math.round(60 + 120 * head)},${(0.55 + 0.45 * head) * fade * vis})`;
            ctx.lineWidth = (1.3 + 1.6 * head) * (R / 220);
            ctx.beginPath(); ctx.moveTo(prev[0], prev[1]); ctx.lineTo(p[0], p[1]); ctx.stroke();
          }
          prev = p;
        }
      }
      ctx.globalCompositeOperation = 'source-over';

      // блик и тень по краю шара — объём
      const shade = ctx.createRadialGradient(cx - R * 0.3, cy - R * 0.35, R * 0.2, cx, cy, R * 1.02);
      shade.addColorStop(0, 'rgba(255,255,255,0.06)'); shade.addColorStop(0.7, 'rgba(0,0,0,0)'); shade.addColorStop(1, 'rgba(0,0,10,0.55)');
      ctx.fillStyle = shade; ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fill();

      if (!reduced) raf = requestAnimationFrame(draw);
    }

    const onVis = () => { cancelAnimationFrame(raf); if (!document.hidden) raf = requestAnimationFrame(draw); };
    const ro = new ResizeObserver(resize); ro.observe(canvas);
    resize(); raf = requestAnimationFrame(draw);
    document.addEventListener('visibilitychange', onVis);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); document.removeEventListener('visibilitychange', onVis); };
  }, []);

  return <canvas ref={canvasRef} className={`globe ${className}`} aria-hidden="true" />;
}

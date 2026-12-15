import { useEffect, useRef, useState } from 'react';
import { achievements, projects, team } from '../data.js';

const sdgCount = new Set(projects.flatMap((p) => p.sdg.map((s) => s.goal))).size;

const stats = [
  { value: projects.length, label: 'социальных проекта в работе' },
  { value: team.length, suffix: '+', label: 'участников и наставников' },
  { value: sdgCount, label: 'целей устойчивого развития ООН' },
  { value: achievements.length, label: 'награды на EXPO 2026' },
];

const words = ['Предпринимательство', 'Польза людям', 'Экология', 'Транспорт', 'Безопасность', 'Командная работа', 'Цели ООН'];

// Число плавно «набегает» от 0, когда блок появляется на экране
function CountUp({ value, suffix = '' }) {
  const ref = useRef(null);
  const [n, setN] = useState(value);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    setN(0);
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (t) => {
        const k = Math.min(1, (t - start) / 1400);
        setN(Math.round(value * (1 - (1 - k) ** 3)));
        if (k < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(ref.current);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [value]);
  return <span ref={ref}>{n}{suffix}</span>;
}

export default function Stats() {
  return (
    <section className="stats" aria-label="Enactus EC в цифрах">
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[0, 1].map((k) => (
            <span className="marquee-group" key={k}>
              {words.map((w) => <span key={w}>{w}<i>✦</i></span>)}
            </span>
          ))}
        </div>
      </div>
      <div className="wrap">
        <dl className="stats-grid" data-reveal data-stagger>
          {stats.map((s) => (
            <div key={s.label}>
              <dt><CountUp value={s.value} suffix={s.suffix} /></dt>
              <dd>{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

import { useEffect, useRef } from 'react';

// Короткий манифест: слова «загораются» по мере прокрутки.
// Слова в *звёздочках* выделяются жёлтым маркером.
const TEXT = 'Мы верим, что студенты могут *менять мир* уже сейчас. Не когда-нибудь потом, а *рядом с собой* — в колледже, в районе, в городе. Предпринимательство для нас — способ сделать пользу *устойчивой.*';

const words = [];
let accent = false;
TEXT.split(' ').forEach((raw) => {
  let w = raw;
  const starts = w.startsWith('*');
  if (starts) { accent = true; w = w.slice(1); }
  const ends = w.includes('*');
  w = w.replace('*', '');
  words.push({ w, accent });
  if (ends) accent = false;
});

export default function Manifesto() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    const spans = el.querySelectorAll('.mw');
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      spans.forEach((s) => s.classList.add('is-lit'));
      return undefined;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 — блок только показался снизу, 1 — дошёл до верхней трети экрана
      const progress = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.35)));
      const lit = Math.round(progress * spans.length);
      spans.forEach((s, i) => s.classList.toggle('is-lit', i < lit));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(raf); };
  }, []);

  return (
    <section className="manifesto" aria-label="Во что мы верим">
      <div className="wrap manifesto-inner">
        <span className="manifesto-quote" aria-hidden="true">“</span>
        <p ref={ref} className="manifesto-text">
          <span className="sr-only">{TEXT.replaceAll('*', '')}</span>
          <span aria-hidden="true">
            {words.map((x, i) => <span key={i} className={x.accent ? 'mw mw-accent' : 'mw'}>{x.w} </span>)}
          </span>
        </p>
        <p className="manifesto-sign">— команда Enactus EC</p>
      </div>
    </section>
  );
}

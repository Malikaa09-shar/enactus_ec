import { useEffect, useRef } from 'react';

// Анимированный курсор: точка + кольцо, которое догоняет её с задержкой.
// Над ссылками и кнопками кольцо увеличивается, при нажатии сжимается.
const HOVERABLE = 'a, button, [role="button"], .team-card, .project-card, .filter-button, label';

export default function Cursor() {
  const dot = useRef(null);
  const ring = useRef(null);

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return undefined;
    document.documentElement.classList.add('has-custom-cursor');
    const pos = { x: -100, y: -100, rx: -100, ry: -100 };
    let raf = 0, visible = false;

    const loop = () => {
      pos.rx += (pos.x - pos.rx) * 0.11; pos.ry += (pos.y - pos.ry) * 0.11;
      dot.current.style.transform = `translate(${pos.x}px, ${pos.y}px)`;
      ring.current.style.transform = `translate(${pos.rx}px, ${pos.ry}px)`;
      raf = requestAnimationFrame(loop);
    };
    const move = (e) => {
      pos.x = e.clientX; pos.y = e.clientY;
      if (!visible) { visible = true; pos.rx = pos.x; pos.ry = pos.y; ring.current.parentNode.classList.add('is-visible'); }
      const hover = e.target.closest?.(HOVERABLE);
      const text = e.target.closest?.('input, textarea, select');
      ring.current.parentNode.classList.toggle('is-hover', Boolean(hover) && !text);
      ring.current.parentNode.classList.toggle('is-text', Boolean(text));
    };
    const down = () => ring.current.parentNode.classList.add('is-down');
    const up = () => ring.current.parentNode.classList.remove('is-down');
    const leave = () => { visible = false; ring.current.parentNode.classList.remove('is-visible'); };

    raf = requestAnimationFrame(loop);
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerdown', down);
    window.addEventListener('pointerup', up);
    document.documentElement.addEventListener('pointerleave', leave);
    return () => {
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerdown', down);
      window.removeEventListener('pointerup', up);
      document.documentElement.removeEventListener('pointerleave', leave);
    };
  }, []);

  return (
    <div className="cursor" aria-hidden="true">
      <span className="cursor-ring" ref={ring}><i /></span>
      <span className="cursor-dot" ref={dot}><i /></span>
    </div>
  );
}

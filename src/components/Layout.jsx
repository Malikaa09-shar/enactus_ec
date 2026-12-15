import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import DotField from './DotField.jsx';
import Cursor from './Cursor.jsx';

// Элементы, на которых при нажатии появляется стеклянная волна
const PRESSABLE = 'a, button, .team-card, .project-card, .step-card, .value-card, .detail-card, .achievement-card, .glass-stat, .filter-button';

function glassRipple(event) {
  const target = event.target.closest(PRESSABLE);
  if (!target || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const rect = target.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height) * 2.2;
  const ripple = document.createElement('span');
  ripple.className = 'glass-ripple';
  ripple.style.width = ripple.style.height = `${size}px`;
  ripple.style.left = `${event.clientX - rect.left - size / 2}px`;
  ripple.style.top = `${event.clientY - rect.top - size / 2}px`;
  if (getComputedStyle(target).position === 'static') target.style.position = 'relative';
  target.classList.add('has-ripple', 'is-pressed');
  target.appendChild(ripple);
  const release = () => target.classList.remove('is-pressed');
  window.addEventListener('pointerup', release, { once: true });
  ripple.addEventListener('animationend', () => ripple.remove());
}

export default function Layout() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    document.getElementById('main-content')?.focus({ preventScroll: true });
  }, [pathname]);
  useEffect(() => {
    const routeTitles = [
      [/^\/$/, 'Enactus EC · Инженерный колледж'],
      [/^\/about/, 'Об Enactus · Enactus EC'],
      [/^\/projects/, 'Проекты · Enactus EC'],
      [/^\/team/, 'Команда · Enactus EC'],
      [/^\/achievements/, 'Достижения · Enactus EC'],
      [/^\/partners/, 'Партнёрам · Enactus EC'],
      [/^\/join/, 'Вступить в команду · Enactus EC'],
    ];
    document.title = routeTitles.find(([pattern]) => pattern.test(pathname))?.[1] || 'Страница не найдена · Enactus EC';
  }, [pathname]);
  useEffect(() => {
    document.addEventListener('pointerdown', glassRipple);
    return () => document.removeEventListener('pointerdown', glassRipple);
  }, []);

  return (
    <>
      <div className="glass-bg" aria-hidden="true"><DotField /></div>
      <Cursor />
      <a className="skip-link" href="#main-content">К содержимому</a>
      <Header />
      <main id="main-content" tabIndex="-1"><Outlet /></main>
      <Footer />
    </>
  );
}

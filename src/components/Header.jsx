import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import ThemeToggle from './ThemeToggle.jsx';

export const NAV = [
  { id: 'about', label: 'Об Enactus' },
  { id: 'projects', label: 'Проекты' },
  { id: 'team', label: 'Команда' },
  { id: 'achievements', label: 'Достижения' },
  { id: 'partners', label: 'Партнёрам' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');

  // подсветка пункта меню того раздела, который сейчас на экране
  useEffect(() => {
    const sections = [...NAV, { id: 'join' }].map((n) => document.getElementById(n.id)).filter(Boolean);
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); });
    }, { rootMargin: '-40% 0px -55% 0px' });
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="header">
      <div className="wrap header-row">
        <a href="#top" className="brand" onClick={close} aria-label="Enactus EC — в начало">
          <img src="/logo.png" alt="" width="36" height="36" />
          <span><strong>Enactus EC</strong><small>Инженерный колледж</small></span>
        </a>

        <nav id="nav" className={open ? 'nav is-open' : 'nav'} aria-label="Разделы сайта">
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`} className={active === n.id ? 'nav-link is-active' : 'nav-link'} aria-current={active === n.id ? 'true' : undefined} onClick={close}>{n.label}</a>
          ))}
          <a href="#join" className="btn btn-primary btn-sm nav-join" onClick={close}>Вступить</a>
        </nav>

        <div className="header-tools">
          <ThemeToggle />
          <button className="menu-btn" type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls="nav" aria-label={open ? 'Закрыть меню' : 'Открыть меню'}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </header>
  );
}

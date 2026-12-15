import { useEffect, useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import ThemeToggle from './ThemeToggle.jsx';

const links = [
  { to: '/about', label: 'Об Enactus' },
  { to: '/projects', label: 'Проекты' },
  { to: '/team', label: 'Команда' },
  { to: '/achievements', label: 'Достижения' },
  { to: '/partners', label: 'Партнёрам' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const menuToggle = useRef(null);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') {
        close();
        menuToggle.current?.focus();
      }
    };
    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [open]);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="brand" onClick={close} aria-label="Enactus — на главную">
          <img className="brand-avatar" src="/logo.png" alt="Enactus Engineering College" />
          <span className="brand-copy"><strong>ENACTUS EC</strong><small>Инженерный колледж</small></span>
        </Link>

        <ThemeToggle />

        <button
          ref={menuToggle}
          className="menu-toggle"
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
          aria-expanded={open}
          aria-controls="primary-navigation"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>

        <nav id="primary-navigation" className={open ? 'primary-nav is-open' : 'primary-nav'} aria-label="Основная навигация">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} className="nav-link" onClick={close}>{link.label}</NavLink>
          ))}
          <Link className="button button-small button-dark nav-join" to="/join" onClick={close}>
            Вступить <ArrowUpRight size={16} />
          </Link>
        </nav>
      </div>
    </header>
  );
}

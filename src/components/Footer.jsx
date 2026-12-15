import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import ContactLinks from './ContactLinks.jsx';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-brand-block">
          <Link to="/" className="brand brand-footer">
            <img className="brand-avatar" src="/logo.png" alt="Enactus Engineering College" />
            <span className="brand-copy"><strong>ENACTUS EC</strong><small>Инженерный колледж</small></span>
          </Link>
          <p>Студенты, которые превращают идеи в проекты для пользы общества.</p>
        </div>
        <nav className="footer-nav" aria-label="Навигация в подвале">
          <strong>Разделы</strong>
          <Link to="/about">Об Enactus</Link>
          <Link to="/projects">Проекты</Link>
          <Link to="/team">Команда</Link>
        </nav>
        <div className="footer-contacts">
          <strong>Контакты</strong>
          <ContactLinks only={['instagram', 'whatsapp', 'telegram', 'email', 'address']} variant="compact" />
        </div>
        <div className="footer-cta">
          <strong>Есть идея?</strong>
          <p>Приходи знакомиться и создавать вместе.</p>
          <Link to="/join" className="text-link">Присоединиться <ArrowUpRight size={16} /></Link>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Enactus EC · Инженерный колледж</span>
        <span>Сделано студенческой командой</span>
      </div>
    </footer>
  );
}

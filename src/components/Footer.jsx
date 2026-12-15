import { ArrowRight } from 'lucide-react';
import { contacts } from '../data.js';
import { NAV } from './Header.jsx';

const items = [
  ['Instagram', contacts.instagram],
  ['WhatsApp', contacts.whatsapp],
  ['Telegram', contacts.telegram],
  ['Почта', contacts.email],
  ['Адрес', contacts.address],
  ['Сайт колледжа', contacts.site],
];

export default function Footer() {
  return (
    <footer className="footer" id="contacts">
      <div className="wrap footer-cta" data-reveal>
        <h2>Есть идея, которая изменит город? <em>Расскажи нам.</em></h2>
        <a className="btn btn-accent" href="#join">Вступить в команду <ArrowRight size={16} /></a>
      </div>
      <div className="wrap footer-grid">
        <div>
          <a href="#top" className="brand">
            <img src="/logo.png" alt="" width="36" height="36" />
            <span><strong>Enactus EC</strong><small>Инженерный колледж</small></span>
          </a>
          <p className="footer-text">Студенческая команда, которая превращает идеи в проекты с пользой для общества.</p>
          <p className="footer-text">Вопросы о вступлении — HR-отделу: <a href="https://wa.me/996701395050" target="_blank" rel="noreferrer">+996 701 395 050</a></p>
        </div>
        <nav aria-label="Разделы в подвале">
          <h2 className="footer-title">Разделы</h2>
          <ul>
            {NAV.map((n) => <li key={n.id}><a href={`#${n.id}`}>{n.label}</a></li>)}
            <li><a href="#join">Вступить</a></li>
          </ul>
        </nav>
        <div>
          <h2 className="footer-title">Контакты</h2>
          <dl className="contact-list">
            {items.map(([title, c]) => {
              const external = c.url.startsWith('http');
              return (
                <div key={title}>
                  <dt>{title}</dt>
                  <dd><a href={c.url} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}>{c.label}</a></dd>
                </div>
              );
            })}
          </dl>
        </div>
      </div>
      <div className="wrap footer-bottom">
        <span>© 2026 Enactus EC · Инженерный колледж</span>
        <span>Сделано студенческой командой</span>
      </div>
    </footer>
  );
}

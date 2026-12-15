import { Globe, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { contacts } from '../data.js';

export function InstagramIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

const items = [
  ['instagram', InstagramIcon, 'Instagram'],
  ['whatsapp', MessageCircle, 'WhatsApp'],
  ['telegram', Send, 'Telegram'],
  ['phone', Phone, 'Телефон'],
  ['email', Mail, 'Почта'],
  ['address', MapPin, 'Адрес'],
  ['site', Globe, 'Сайт колледжа'],
];

export default function ContactLinks({ only, variant = 'list' }) {
  const list = only ? items.filter(([k]) => only.includes(k)) : items;
  return (
    <ul className={`contact-links contact-links-${variant}`}>
      {list.map(([key, Icon, title]) => {
        const c = contacts[key];
        const external = !c.url.startsWith('tel:') && !c.url.startsWith('mailto:');
        return (
          <li key={key}>
            <a href={c.url} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})} aria-label={`${title}: ${c.label}`}>
              <span className="contact-icon"><Icon size={17} /></span>
              <span className="contact-text"><small>{title}</small>{c.label}</span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}

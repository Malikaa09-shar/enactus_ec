import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

// Тёмно-синий баннер-призыв с силуэтом гор внизу.
export default function CtaBand() {
  return (
    <section className="cta-band">
      <div className="container cta-band-inner">
        <span className="cta-band-eyebrow">ВЫСОКИЕ ЦЕЛИ · СВЕТЛОЕ ЗАВТРА</span>
        <h2>Готов менять мир вместе с нами?</h2>
        <p>Присоединяйся к команде Enactus EC — превращай идеи в проекты, которые приносят пользу людям.</p>
        <div className="cta-band-actions">
          <Link className="button button-lime" to="/join">Вступить в команду <ArrowRight size={17} /></Link>
          <Link className="cta-band-outline" to="/projects">Смотреть проекты</Link>
        </div>
      </div>
      <svg className="cta-band-mountains" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 120 L170 70 L240 92 L380 38 L470 78 L560 60 L700 96 L860 30 L960 72 L1060 54 L1180 88 L1300 24 L1440 74 L1440 120 Z" fill="rgba(255,255,255,.06)" />
        <path d="M0 120 L120 96 L250 58 L330 82 L450 66 L590 104 L700 72 L820 92 L980 50 L1080 84 L1210 62 L1330 98 L1440 80 L1440 120 Z" fill="#141a2a" />
        <path d="M380 38 L352 50 L372 46 L390 52 Z M860 30 L832 44 L856 40 L878 46 Z M1300 24 L1272 38 L1296 34 L1318 40 Z" fill="rgba(255,255,255,.85)" />
      </svg>
    </section>
  );
}

import { ArrowRight, Award } from 'lucide-react';

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-grid" aria-hidden="true" />
      <div className="wrap">
        <p className="hero-kicker anim-fade"><span className="dot" aria-hidden="true" />Студенческая команда Инженерного колледжа · Бишкек</p>
        <h1 className="hero-title">
          <span className="line"><span>Меняем мир.</span></span>
          <span className="line"><span>Начинаем <mark>рядом.</mark></span></span>
        </h1>
        <div className="hero-bottom">
          <p className="hero-lead anim-fade" style={{ '--d': '.55s' }}>Enactus EC запускает социальные проекты — от идеи до первых результатов: экология, транспорт, безопасность.</p>
          <div className="hero-actions anim-fade" style={{ '--d': '.7s' }}>
            <a className="btn btn-accent" href="#join">Вступить в команду <ArrowRight size={16} /></a>
            <a className="btn btn-ghost" href="#projects">Наши проекты</a>
          </div>
        </div>

        <figure className="hero-media">
          <span className="hero-shape" aria-hidden="true" />
          <img src="/hero-team.jpg" alt="Команда Enactus Engineering College с кубками" width="2080" height="1304" fetchpriority="high" />
          <figcaption className="hero-badge">
            <span className="hero-badge-icon"><Award size={20} /></span>
            <span><strong>«Прорыв года»</strong><small>EXPO «Жаштар Стартаптары» · 2026</small></span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

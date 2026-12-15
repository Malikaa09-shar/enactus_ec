import { ArrowDownRight, ArrowRight, BarChart3, Lightbulb, Rocket } from 'lucide-react';
import { Link } from 'react-router-dom';
import CtaBand from '../components/CtaBand.jsx';
import ProjectCard from '../components/ProjectCard.jsx';
import SectionTitle from '../components/SectionTitle.jsx';
import { projects } from '../data.js';

const steps = [
  { number: '01', Icon: Lightbulb, title: 'Замечаем проблему', text: 'Слушаем людей и исследуем, что можно изменить вокруг.' },
  { number: '02', Icon: Rocket, title: 'Проверяем идею', text: 'Создаём решение и думаем, как сделать его устойчивым.' },
  { number: '03', Icon: BarChart3, title: 'Измеряем пользу', text: 'Смотрим на результаты, учимся и развиваем проект.' },
];

export default function Home() {
  return (
    <>
      <section className="glass-hero" onPointerMove={(event) => {
        if (!window.matchMedia('(pointer: fine)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const bounds = event.currentTarget.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width - 0.5;
        const y = (event.clientY - bounds.top) / bounds.height - 0.5;
        event.currentTarget.style.setProperty('--planet-x', `${x * 20}px`);
        event.currentTarget.style.setProperty('--planet-y', `${y * 14}px`);
      }} onPointerLeave={(event) => {
        event.currentTarget.style.setProperty('--planet-x', '0px');
        event.currentTarget.style.setProperty('--planet-y', '0px');
      }}>
        <img className="glass-hero-img" src="/hero-team.jpg" alt="Команда Enactus Engineering College с кубками" />
        <div className="glass-hero-shade" />
        <div className="hero-planet" aria-hidden="true"><span className="planet-ring" /><span className="planet-moon" /></div>
        <div className="container glass-hero-inner">
          <div className="glass-stats">
            {steps.map(({ number, title }) => (
              <div className="glass-card glass-stat" key={number}><strong>{number}</strong><span>{title}</span></div>
            ))}
          </div>
          <p className="glass-lead">Студенты Инженерного колледжа, которые превращают идеи в проекты с пользой для людей.</p>
          <div className="glass-title">
            <p className="glass-caption">Студенческая команда · Инженерный колледж</p>
            <h1>Меняем мир.{' '}<br />Начинаем рядом.</h1>
          </div>
          <Link className="glass-cta" to="/join">Стать частью команды <ArrowRight size={17} /></Link>
          <div className="glass-bottom">
            <span>Предпринимательство</span><span>Польза обществу</span><span>Устойчивые решения</span>
          </div>
          <a className="glass-scroll" href="#what" aria-label="Что такое Enactus"><ArrowDownRight size={20} /></a>
        </div>
      </section>

      <section className="section what-section" id="what">
        <div className="container what-grid">
          <div className="what-copy">
            <h2>Что такое <em>Enactus?</em></h2>
            <p>Enactus — международное студенческое движение, которое объединяет студентов, наставников и бизнес-лидеров вокруг социального предпринимательства.</p>
            <p>Наша цель — находить реальные проблемы рядом с нами и превращать идеи в проекты, которые приносят пользу людям, обществу и природе.</p>
            <Link className="text-link" to="/about">Подробнее об Enactus <ArrowRight size={16} /></Link>
          </div>
          <div className="what-photo">
            <span className="what-diamond what-diamond-1" aria-hidden="true" />
            <span className="what-diamond what-diamond-2" aria-hidden="true" />
            <img src="/info-session.jpg" alt="Enactus Information Session в Инженерном колледже" />
          </div>
        </div>
      </section>

      <section className="section" id="about">
        <div className="container">
          <SectionTitle eyebrow="НАШ ПОДХОД" title="Идея должна работать в жизни" text="Enactus — это возможность учиться предпринимательству через реальные задачи и командные проекты." />
          <div className="steps-grid">
            {steps.map(({ number, Icon, title, text }) => (
              <article className="step-card" key={number}>
                <div className="step-card-top"><span>{number}</span><Icon size={21} /></div>
                <h3>{title}</h3><p>{text}</p>
              </article>
            ))}
          </div>
          <Link className="text-link section-link" to="/about">Подробнее об Enactus <ArrowRight size={16} /></Link>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <div className="section-heading-row">
            <SectionTitle eyebrow="НАШИ ПРОЕКТЫ" title="Идеи, которые мы уже развиваем" text="От концепции до первых продаж: проекты команды Enactus EC." />
            <Link className="text-link" to="/projects">Все направления <ArrowRight size={16} /></Link>
          </div>
          <div className="project-grid">
            {projects.slice(0, 4).map((project, index) => <ProjectCard key={project.id} project={project} index={index} />)}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container join-banner">
          <div><span className="eyebrow">ТВОЯ ИДЕЯ ТОЖЕ ВАЖНА</span><h2>Хочешь менять что-то вокруг?</h2><p>Приходи знакомиться с командой, пробуй себя в проекте и учись вместе с нами.</p></div>
          <Link className="button button-lime" to="/join">Как вступить <ArrowRight size={17} /></Link>
          <span className="banner-star" aria-hidden="true">✳</span>
        </div>
      </section>
      <CtaBand />
    </>
  );
}

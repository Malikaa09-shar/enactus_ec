import { ArrowDownRight, ArrowRight, BarChart3, Lightbulb, Rocket } from 'lucide-react';
import { Link } from 'react-router-dom';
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
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="hero-kicker"><span className="status-dot" /> Студенческая команда · Инженерный колледж</p>
            <h1>Меняем мир.<br /><em>Начинаем рядом.</em></h1>
            <p className="hero-lead">Мы соединяем предпринимательство, командную работу и желание решать проблемы, которые важны людям.</p>
            <div className="hero-actions">
              <Link className="button button-dark" to="/join">Стать частью команды <ArrowRight size={17} /></Link>
              <Link className="button button-quiet" to="/projects">Изучить проекты</Link>
            </div>
            <a className="hero-scroll" href="#about"><ArrowDownRight size={17} /> Узнать, как мы работаем</a>
          </div>

          <div className="hero-art" aria-label="Идея превращается в проект и результат">
            <div className="art-orbit art-orbit-outer" />
            <div className="art-orbit art-orbit-inner" />
            <div className="art-sun"><span>Идея</span><strong>→</strong><span>Действие</span></div>
            <div className="art-card art-card-top"><span className="art-card-index">01 / НАЙТИ</span><strong>Проблема<br />рядом</strong><Lightbulb size={23} /></div>
            <div className="art-card art-card-bottom"><span className="art-card-index">02 / СОЗДАТЬ</span><strong>Польза<br />для людей</strong><span className="art-card-spark">✳</span></div>
            <span className="art-caption">Enactus · EC</span>
          </div>
        </div>
      </section>

      <section className="principles-band" aria-label="Наш подход">
        <div className="container principles-row">
          <p>Предпринимательство</p><span>×</span><p>Польза обществу</p><span>×</span><p>Устойчивые решения</p>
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
            <SectionTitle eyebrow="ИДЕИ ИНИЦИАТИВ" title="С чего может начаться проект" text="Примеры направлений для командной работы. Здесь появятся реальные проекты колледжа." />
            <Link className="text-link" to="/projects">Все направления <ArrowRight size={16} /></Link>
          </div>
          <div className="project-grid">
            {projects.slice(0, 3).map((project, index) => <ProjectCard key={project.id} project={project} index={index} />)}
          </div>
          <p className="data-note">Карточки — примеры для макета. Команда сможет заменить их своими проектами и подтверждёнными результатами.</p>
        </div>
      </section>

      <section className="section">
        <div className="container join-banner">
          <div><span className="eyebrow">ТВОЯ ИДЕЯ ТОЖЕ ВАЖНА</span><h2>Хочешь менять что-то вокруг?</h2><p>Приходи знакомиться с командой, пробуй себя в проекте и учись вместе с нами.</p></div>
          <Link className="button button-lime" to="/join">Как вступить <ArrowRight size={17} /></Link>
          <span className="banner-star" aria-hidden="true">✳</span>
        </div>
      </section>
    </>
  );
}

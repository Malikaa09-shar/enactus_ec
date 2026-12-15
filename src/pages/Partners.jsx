import { ArrowRight, Coffee, Handshake, Leaf, Lightbulb, PackageCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import SectionTitle from '../components/SectionTitle.jsx';
import { partners, projects } from '../data.js';

const ways = [
  { Icon: Lightbulb, title: 'Экспертиза', text: 'Поделиться опытом, дать обратную связь или стать наставником команды.' },
  { Icon: PackageCheck, title: 'Ресурсы', text: 'Помочь с материалами, пространством или инструментами для проекта.' },
  { Icon: Handshake, title: 'Партнёрство', text: 'Вместе проверить идею и создать устойчивый социальный проект.' },
];

export default function Partners() {
  return (
    <>
      <section className="page-hero"><div className="container page-hero-inner"><span className="eyebrow">ВМЕСТЕ БОЛЬШЕ</span><h1>Партнёрам</h1><p>Поддержка бизнеса и сообщества помогает студенческим идеям стать работающими решениями.</p></div></section>
      <section className="section"><div className="container">
        <SectionTitle eyebrow="С НАМИ РАБОТАЮТ" title="Партнёры наших проектов" text="Компании и заведения, которые помогают конкретным проектам Enactus EC." />
        <div className="partner-list">
          {partners.map((p) => {
            const project = projects.find((x) => x.id === p.project);
            return (
              <article className="partner-card" key={p.id}>
                {project && <span className="partner-badge">Партнёр проекта {project.title}</span>}
                <div className="partner-link-row">
                  <div className="partner-side">
                    <span className="partner-logo"><Coffee size={28} strokeWidth={1.7} /></span>
                    <div><span className="partner-type">{p.type}</span><h3>{p.name}</h3></div>
                  </div>
                  {project && <>
                    <span className="partner-connector" aria-hidden="true"><span /><ArrowRight size={18} /></span>
                    <Link className="partner-side partner-side-project" to={`/projects/${project.id}`}>
                      <span className="partner-logo partner-logo-project"><Leaf size={28} strokeWidth={1.7} /></span>
                      <div><span className="partner-type">Проект</span><h3>{project.title}</h3></div>
                    </Link>
                  </>}
                </div>
                <p>{p.text}</p>
                <ol className="partner-flow">{p.flow.map((step, i) => <li key={step}><span>{String(i + 1).padStart(2, '0')}</span>{step}</li>)}</ol>
                {project && <Link className="partner-project" to={`/projects/${project.id}`}>Подробнее о проекте {project.title} <ArrowRight size={16} /></Link>}
              </article>
            );
          })}
        </div>
      </div></section>
      <section className="section"><div className="container"><SectionTitle eyebrow="КАК ПОМОЧЬ" title="Ваш опыт может изменить проект" text="Можно начать с небольшого шага — поделиться знаниями, ресурсами или временем." /><div className="value-grid">{ways.map(({ Icon, title, text }) => <article className="value-card" key={title}><Icon size={24} /><h3>{title}</h3><p>{text}</p></article>)}</div><p className="data-note partner-note">Хотите стать партнёром? Напишите нам — все контакты есть на странице «Вступить».</p><div className="partner-actions"><Link className="button button-dark" to="/projects">Посмотреть проекты <ArrowRight size={16} /></Link><Link className="button button-outline" to="/join">Связаться с командой</Link></div></div></section>
    </>
  );
}

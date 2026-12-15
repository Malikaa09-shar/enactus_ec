import { ArrowRight, Coffee, Recycle, Sprout } from 'lucide-react';

const FLOW_ICONS = [Coffee, Recycle, Sprout];
import SectionHead from './SectionHead.jsx';
import { hrWhatsapp, partners, projects } from '../data.js';

const ways = [
  { title: 'Экспертиза', text: 'Поделиться опытом, дать обратную связь или стать наставником команды.' },
  { title: 'Ресурсы', text: 'Помочь материалами, пространством или инструментами для проекта.' },
  { title: 'Партнёрство', text: 'Вместе проверить идею и создать устойчивый социальный проект.' },
];

const partnerMessage = encodeURIComponent('Здравствуйте! Мы хотим обсудить партнёрство с Enactus EC.');

export default function Partners() {
  return (
    <section className="section" id="partners">
      <div className="wrap">
        <SectionHead num="05" label="Партнёрам" title={<>С кем мы <mark>работаем</mark></>}>
          <p>Партнёры дают проектам ресурсы и опыт, а команда — новые идеи и пользу для города.</p>
        </SectionHead>

        <ul className="rows" data-reveal data-stagger>
          {partners.map((p) => {
            const project = projects.find((x) => x.id === p.project);
            return (
              <li className="row" key={p.id}>
                <span className="row-year">{p.type}</span>
                <div className="row-main">
                  <h3>{p.name} <span className="arrow-sep">→</span> <a href={`#project-${project.id}`}>{project.title}</a></h3>
                  <p>{p.text}</p>
                  <ol className="flow-diagram">
                    {p.flow.map((s, i) => { const I = FLOW_ICONS[i] || Sprout; return <li key={s}><span className="flow-node"><I size={18} /></span><span className="flow-label">{s}</span></li>; })}
                  </ol>
                </div>
                <span className="row-tag">Партнёр проекта</span>
              </li>
            );
          })}
        </ul>

        <div className="partner-cta" data-reveal>
          <div>
            <h3>Как можно помочь</h3>
            <dl className="def-list def-list-3">
              {ways.map((w) => <div key={w.title}><dt>{w.title}</dt><dd>{w.text}</dd></div>)}
            </dl>
          </div>
          <div className="partner-cta-actions">
            <a className="btn btn-accent" href={`https://wa.me/${hrWhatsapp}?text=${partnerMessage}`} target="_blank" rel="noreferrer">Обсудить партнёрство <ArrowRight size={16} /></a>
            <a className="link" href="mailto:info@college.edu.kg?subject=Партнёрство с Enactus EC">info@college.edu.kg</a>
          </div>
        </div>
      </div>
    </section>
  );
}

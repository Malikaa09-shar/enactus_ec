import { useEffect, useState } from 'react';
import { ArrowUpRight, Car, Leaf, Plus, ShieldCheck, Utensils } from 'lucide-react';

const ICONS = { easygo: Car, ecobrew: Leaf, keepo: ShieldCheck, saqta: Utensils };
import SectionHead from './SectionHead.jsx';
import { partners, projects, sdgGoals } from '../data.js';

// Цвет цифры на значке ЦУР: белый или тёмный — какой читается лучше на официальном цвете цели
function textOn(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  const L = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return (1.05 / (L + 0.05)) >= 4.5 ? '#ffffff' : '#111317';
}

// значок Instagram (простая линейная иконка)
function InstagramIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".6" fill="currentColor" />
    </svg>
  );
}

const handle = (url) => `@${url.replace(/\/+$/, '').split('/').pop()}`;

export default function Projects() {
  const [open, setOpen] = useState(null);

  // ссылка вида #project-ecobrew сразу раскрывает нужный проект
  useEffect(() => {
    const fromHash = () => {
      const id = window.location.hash.replace('#project-', '');
      if (projects.some((p) => p.id === id)) setOpen(id);
    };
    fromHash();
    window.addEventListener('hashchange', fromHash);
    return () => window.removeEventListener('hashchange', fromHash);
  }, []);

  return (
    <section className="section" id="projects">
      <div className="wrap">
        <SectionHead num="02" label="Проекты" title={<>Идеи, которые мы <mark>уже развиваем</mark></>}>
          <p>Четыре проекта на разных этапах — от концепции до первых продаж. Нажмите на проект, чтобы увидеть задачу, решение, цели ООН и команду.</p>
        </SectionHead>

        <ul className="project-list" data-reveal data-stagger>
          {projects.map((p, i) => {
            const isOpen = open === p.id;
            const partner = partners.find((x) => x.project === p.id);
            return (
              <li className={isOpen ? 'project is-open' : 'project'} id={`project-${p.id}`} key={p.id}>
                <h3 className="project-heading"><button className="project-row" type="button" aria-expanded={isOpen} aria-controls={`project-body-${p.id}`} onClick={() => setOpen(isOpen ? null : p.id)}>
                  <span className="project-num">{String(i + 1).padStart(2, '0')}</span>
                  <span className="project-name"><span className="project-icon" aria-hidden="true">{(() => { const I = ICONS[p.id] || Leaf; return <I size={18} />; })()}</span>{p.title}</span>
                  <span className="project-short">{p.short}
                    <span className="sdg-bar" aria-hidden="true">{p.sdg.map(({ goal }) => <i key={goal} style={{ background: sdgGoals[goal].color }} />)}</span>
                  </span>
                  <span className="project-meta"><span>{p.category}</span><span>{p.stage}</span></span>
                  <span className="project-toggle" aria-hidden="true"><Plus size={18} /></span>
                </button></h3>

                <div className="project-body-wrap" id={`project-body-${p.id}`} inert={!isOpen} aria-hidden={!isOpen}><div className="project-body-inner"><div className="project-body">
                  {p.instagram && (
                    <a className="project-insta" href={p.instagram} target="_blank" rel="noreferrer">
                      <InstagramIcon /><span>Instagram проекта <strong>{handle(p.instagram)}</strong></span><ArrowUpRight size={16} />
                    </a>
                  )}
                  <dl className="project-facts">
                    <div><dt>Проблема</dt><dd>{p.problem}</dd></div>
                    <div><dt>Решение</dt><dd>{p.solution}</dd></div>
                    <div><dt>Результат</dt><dd>{p.result}</dd></div>
                  </dl>

                  <div className="project-side">
                    <div>
                      <h4 className="mini-title">Цели устойчивого развития ООН</h4>
                      <ul className="sdg-list">
                        {p.sdg.map(({ goal, why }) => (
                          <li key={goal}>
                            <span className="sdg-num" style={{ '--sdg': sdgGoals[goal].color, color: textOn(sdgGoals[goal].color) }}>{goal}</span>
                            <span><strong>{sdgGoals[goal].title}</strong>{why}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="mini-title">Команда проекта</h4>
                      <ul className="plain-list">
                        {p.coordinator && <li><strong>{p.coordinator}</strong> — координатор</li>}
                        {p.members.map((m) => <li key={m}>{m}</li>)}
                      </ul>
                      {partner && (
                        <>
                          <h4 className="mini-title">Партнёр</h4>
                          <p className="small">{partner.name} ({partner.type.toLowerCase()}) — {partner.text}</p>
                        </>
                      )}
                    </div>
                  </div>
                  {p.note && <p className="note">{p.note}</p>}
                </div></div></div>
              </li>
            );
          })}
        </ul>

        <div className="project-socials" data-reveal>
          <span className="project-socials-title"><InstagramIcon /> Проекты в Instagram</span>
          <ul>
            {projects.filter((p) => p.instagram).map((p) => (
              <li key={p.id}><a href={p.instagram} target="_blank" rel="noreferrer"><span>{p.title}</span>{handle(p.instagram)}<ArrowUpRight size={14} /></a></li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

import SectionHead from './SectionHead.jsx';
import { achievements, projects } from '../data.js';

export default function Achievements() {
  return (
    <section className="section section-dark" id="achievements">
      <div className="wrap">
        <SectionHead num="04" label="Достижения" title={<>Награды и <mark>признание</mark></>} />
        <ul className="rows" data-reveal data-stagger>
          {achievements.map((a) => (
            <li className="row" key={a.id}>
              <span className="row-year">{a.year}</span>
              <div className="row-main">
                <h3>{a.title}</h3>
                <p>{a.result}</p>
                {a.projects && (
                  <p className="row-links">
                    {a.projects.map((id) => {
                      const p = projects.find((x) => x.id === id);
                      return <a key={id} href={`#project-${id}`}>{p.title}</a>;
                    })}
                  </p>
                )}
              </div>
              <span className="row-tag">{a.level}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

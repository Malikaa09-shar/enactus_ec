import { Award, ArrowRight, Trophy } from 'lucide-react';
import { Link } from 'react-router-dom';
import { achievements, projects, team } from '../data.js';

export default function Achievements() {
  return (
    <>
      <section className="page-hero video-hero"><video className="video-hero-bg" src="/achievements-bg.mp4" poster="/achievements-bg-poster.jpg" autoPlay muted loop playsInline aria-hidden="true" /><div className="video-hero-shade" /><div className="container page-hero-inner"><span className="eyebrow">ПУТЬ КОМАНДЫ</span><h1>Наши достижения</h1><p>Успех — это и награды, и знания, и польза, которую удалось создать вместе.</p></div></section>
      <section className="section"><div className="container">
        {achievements.length ? <div className="achievement-list">{achievements.map((item) => <article className="achievement-card ach-card" key={item.id}>
              <span className="ach-icon"><Trophy size={30} strokeWidth={1.7} /></span>
              <div className="ach-body">
                <div className="ach-meta"><span className="ach-year">{item.year}</span><span className="ach-level">{item.level}</span></div>
                <h2>{item.title}</h2>
                <p>{item.result}</p>
                <div className="ach-links">
                  {(item.projects || []).map((id) => { const pr = projects.find((x) => x.id === id); return pr && <Link key={id} to={`/projects/${id}`}>Проект {pr.title} <ArrowRight size={14} /></Link>; })}
                  {item.person && (() => { const m = team.find((x) => x.id === item.person); return m && <Link to={`/team/${m.group}`}>{m.name} <ArrowRight size={14} /></Link>; })()}
                </div>
              </div>
            </article>)}</div> : <div className="empty-state"><span className="empty-icon"><Award size={24} /></span><h2>Расскажем о результатах совсем скоро</h2><p>Добавьте подтверждённые награды, участие в конкурсах и важные результаты проектов.</p><Link className="text-link" to="/projects">Посмотреть направления проектов <ArrowRight size={16} /></Link></div>}
      </div></section>
    </>
  );
}

import { Award, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { achievements } from '../data.js';

export default function Achievements() {
  return (
    <>
      <section className="page-hero"><div className="container page-hero-inner"><span className="eyebrow">ПУТЬ КОМАНДЫ</span><h1>Наши достижения</h1><p>Успех — это и награды, и знания, и польза, которую удалось создать вместе.</p></div></section>
      <section className="section"><div className="container">
        {achievements.length ? <div className="achievement-list">{achievements.map((item) => <article className="achievement-card" key={item.id}><span className="empty-icon"><Award size={22} /></span><div><span className="eyebrow">{item.year} · {item.level}</span><h2>{item.title}</h2><p>{item.result}</p></div></article>)}</div> : <div className="empty-state"><span className="empty-icon"><Award size={24} /></span><h2>Расскажем о результатах совсем скоро</h2><p>Добавьте подтверждённые награды, участие в конкурсах и важные результаты проектов.</p><Link className="text-link" to="/projects">Посмотреть направления проектов <ArrowRight size={16} /></Link></div>}
      </div></section>
    </>
  );
}

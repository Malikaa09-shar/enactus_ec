import { ArrowRight, UsersRound } from 'lucide-react';
import { Link } from 'react-router-dom';
import SectionTitle from '../components/SectionTitle.jsx';
import { team } from '../data.js';

export default function Team() {
  return (
    <>
      <section className="page-hero"><div className="container page-hero-inner"><span className="eyebrow">ЛЮДИ ЗА ИДЕЯМИ</span><h1>Команда Enactus</h1><p>Студенты, которые хотят учиться, пробовать новое и создавать решения вместе.</p></div></section>
      <section className="section"><div className="container"><SectionTitle eyebrow="ЗНАКОМСТВО" title="Команда начинается с людей" text="Добавьте сюда согласованные имена, роли и короткие истории участников." />
        {team.length ? <div className="team-grid">{team.map((member) => <article className="team-card" key={member.id}><div className="team-avatar">{member.name.slice(0, 1)}</div><h3>{member.name}</h3><p>{member.role}</p></article>)}</div> : <div className="empty-state team-empty"><span className="empty-icon"><UsersRound size={24} /></span><h2>Состав команды скоро появится</h2><p>Когда команда согласует информацию об участниках, здесь появятся их имена и роли.</p></div>}
        <div className="join-banner join-banner-compact"><div><span className="eyebrow">НОВЫМ УЧАСТНИКАМ</span><h2>В команде есть место для тебя</h2><p>Расскажи о себе и узнай, как присоединиться.</p></div><Link className="button button-lime" to="/join">Как вступить <ArrowRight size={17} /></Link></div>
      </div></section>
    </>
  );
}

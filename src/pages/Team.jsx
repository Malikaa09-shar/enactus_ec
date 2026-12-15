import { ArrowRight, UsersRound } from 'lucide-react';
import { Link } from 'react-router-dom';
import CtaBand from '../components/CtaBand.jsx';
import SectionTitle from '../components/SectionTitle.jsx';
import MemberCard from '../components/MemberCard.jsx';
import DeptIcon from '../components/DeptIcon.jsx';
import { team, teamGroups } from '../data.js';

export default function Team() {
  const groups = teamGroups.map((g) => ({ ...g, members: team.filter((m) => m.group === g.id) })).filter((g) => g.members.length);
  const departments = groups.filter((g) => g.page);
  return (
    <>
      <section className="page-hero"><div className="container page-hero-inner"><span className="eyebrow">ЛЮДИ ЗА ИДЕЯМИ</span><h1>Команда Enactus</h1><p>Студенты, которые хотят учиться, пробовать новое и создавать решения вместе.</p></div></section>

      <section className="section team-photo-section"><div className="container">
        <figure className="team-hero-photo">
          <img src="/info-session.jpg" alt="Команда Enactus Engineering College на Information Session с кубками" fetchPriority="high" decoding="async" />
          <figcaption><span className="eyebrow">BE PART OF SOMETHING BIGGER</span><strong>Команда Enactus EC на Information Session</strong><p>Студенты Инженерного колледжа, наставники и наши кубки. Каждый новый участник делает команду сильнее.</p><Link className="button button-lime" to="/join">Вступить в команду <ArrowRight size={17} /></Link></figcaption>
        </figure>
      </div></section>

      <section className="section"><div className="container">
        <SectionTitle eyebrow="СТРУКТУРА" title="Отделы команды" text="Выбери отдел, чтобы узнать, чем он занимается и кто в нём работает." />
        <div className="dept-grid">
          {departments.map((g, i) => (
            <Link className="dept-card" to={`/team/${g.id}`} key={g.id}>
              <div className="dept-card-top">
                <span className="dept-icon"><DeptIcon name={g.icon} /></span>
                <span className="dept-num">{String(i + 1).padStart(2, '0')}</span>
              </div>
              <h3>{g.title}</h3>
              <p>{g.tagline}</p>
              <div className="dept-card-bottom">
                <span className="dept-avatars">
                  {g.members.slice(0, 4).map((m) => m.photo
                    ? <img key={m.id} src={m.photo} alt="" />
                    : <span key={m.id}>{m.name.slice(0, 1)}</span>)}
                </span>
                <span className="dept-count">{g.members.length} {plural(g.members.length)}</span>
                <ArrowRight className="dept-arrow" size={18} />
              </div>
            </Link>
          ))}
        </div>
      </div></section>

      <section className="section"><div className="container">
        <SectionTitle eyebrow="ЗНАКОМСТВО" title="Вся команда" text="Руководство, советники и отделы, которые двигают проекты Enactus EC вперёд." />
        {groups.length ? groups.map((g, i) => (
          <div className="team-group" key={g.id}>
            <h3 className="team-group-title"><span className="team-group-num">{String(i + 1).padStart(2, '0')}</span>{g.title}{g.page && <Link className="team-group-link" to={`/team/${g.id}`}>Об отделе <ArrowRight size={14} /></Link>}</h3>
            {g.text && <p className="team-group-text">{g.text}</p>}
            <div className="team-grid team-grid-photo">{g.members.map((m) => <MemberCard member={m} key={m.id} />)}</div>
          </div>
        )) : <div className="empty-state team-empty"><span className="empty-icon"><UsersRound size={24} /></span><h2>Состав команды скоро появится</h2><p>Когда команда согласует информацию об участниках, здесь появятся их имена и роли.</p></div>}
        <div className="join-banner join-banner-compact"><div><span className="eyebrow">НОВЫМ УЧАСТНИКАМ</span><h2>В команде есть место для тебя</h2><p>Расскажи о себе и узнай, как присоединиться.</p></div><Link className="button button-lime" to="/join">Как вступить <ArrowRight size={17} /></Link></div>
      </div></section>
      <CtaBand />
    </>
  );
}

export function plural(n) {
  const m10 = n % 10, m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return 'человек';
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return 'человека';
  return 'человек';
}

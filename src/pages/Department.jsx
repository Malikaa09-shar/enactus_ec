import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import MemberCard from '../components/MemberCard.jsx';
import DeptIcon from '../components/DeptIcon.jsx';
import { team, teamGroups } from '../data.js';
import { plural } from './Team.jsx';

// Отдельная страница отдела: чем занимается, кто в нём и как присоединиться.
export default function Department() {
  const { deptId } = useParams();
  const depts = teamGroups.filter((g) => g.page);
  const index = depts.findIndex((g) => g.id === deptId);
  const dept = depts[index];

  if (!dept) {
    return <section className="section"><div className="container empty-state"><span className="eyebrow">404 · ОТДЕЛ НЕ НАЙДЕН</span><h1>Такого отдела нет</h1><Link className="button button-dark" to="/team">Ко всей команде</Link></div></section>;
  }

  const members = team.filter((m) => m.group === dept.id);
  const prev = depts[(index - 1 + depts.length) % depts.length];
  const next = depts[(index + 1) % depts.length];
  const joinable = dept.id === 'pr' || dept.id === 'hr';

  return (
    <>
      <section className="page-hero dept-hero"><div className="container page-hero-inner">
        <Link className="back-link" to="/team"><ArrowLeft size={16} /> Вся команда</Link>
        <div className="dept-hero-row">
          <span className="dept-hero-icon"><DeptIcon name={dept.icon} size={34} /></span>
          <div>
            <span className="eyebrow">ОТДЕЛ {String(index + 1).padStart(2, '0')} · ENACTUS EC</span>
            <h1>{dept.title}</h1>
          </div>
        </div>
        <p>{dept.text}</p>
        <div className="dept-stats">
          <div><strong>{members.length}</strong><span>{plural(members.length)} в отделе</span></div>
          <div><strong>{dept.focus.length}</strong><span>направления работы</span></div>
        </div>
      </div></section>

      <section className="section"><div className="container">
        <div className="section-title"><span className="eyebrow">ЧЕМ ЗАНИМАЕТСЯ</span><h2>{dept.tagline}</h2></div>
        <div className="dept-focus">
          {dept.focus.map((f, i) => (
            <article className="dept-focus-card" key={f.title}>
              <span className="dept-focus-num">{String(i + 1).padStart(2, '0')}</span>
              <span className="dept-icon"><DeptIcon name={f.icon} size={20} /></span>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </article>
          ))}
        </div>
      </div></section>

      <section className="section"><div className="container">
        <div className="section-title"><span className="eyebrow">КТО В ОТДЕЛЕ</span><h2>Люди отдела</h2></div>
        {members.length ? <div className="team-grid team-grid-photo">{members.map((m) => <MemberCard member={m} key={m.id} />)}</div> : <div className="empty-state team-empty"><h2>Состав отдела скоро появится</h2><p>Команда добавит имена и роли участников, когда информация будет готова.</p></div>}
      </div></section>

      <section className="section"><div className="container">
        {joinable && (
          <div className="join-banner join-banner-compact"><div><span className="eyebrow">ХОЧЕШЬ К НАМ?</span><h2>Присоединяйся к отделу «{dept.title}»</h2><p>Заполни короткую анкету — она сразу уйдёт HR-отделу.</p></div><Link className="button button-lime" to={`/join?dept=${dept.id}`}>Хочу в этот отдел <ArrowRight size={17} /></Link></div>
        )}
        <nav className="dept-pager" aria-label="Другие отделы">
          <Link to={`/team/${prev.id}`} aria-label={`Предыдущий отдел: ${prev.title}`}><ArrowLeft size={16} /><span><small>Предыдущий отдел</small>{prev.title}</span></Link>
          <Link to={`/team/${next.id}`} aria-label={`Следующий отдел: ${next.title}`}><span><small>Следующий отдел</small>{next.title}</span><ArrowRight size={16} /></Link>
        </nav>
      </div></section>
    </>
  );
}

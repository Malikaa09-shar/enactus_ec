import SectionHead from './SectionHead.jsx';
import { team, teamGroups } from '../data.js';

const initials = (name) => name.split(/\s+/).slice(0, 2).map((w) => w[0]).join('').toUpperCase();

function Person({ p }) {
  return (
    <li className="person">
      <div className="person-photo">
        {p.photo
          ? <img src={p.photo} alt={p.name} loading="lazy" />
          : <span aria-hidden="true">{initials(p.name)}</span>}
      </div>
      <p className="person-name">{p.name}</p>
      <p className="person-role">{p.role}</p>
      {p.award && <p className="person-award">{p.award}</p>}
    </li>
  );
}

// Если у отдела есть фото — сетка портретов, если нет — аккуратный список.
function PeopleList({ people }) {
  if (people.some((p) => p.photo)) {
    return <ul className="people" data-stagger>{people.map((p) => <Person p={p} key={p.id} />)}</ul>;
  }
  return (
    <ul className="people-rows" data-stagger>
      {people.map((p) => (
        <li key={p.id}>
          <span className="avatar" aria-hidden="true">{initials(p.name)}</span>
          <span className="people-rows-text"><strong>{p.name}</strong><span>{p.role}</span></span>
        </li>
      ))}
    </ul>
  );
}

export default function Team() {
  const groups = teamGroups.filter((g) => team.some((p) => p.group === g.id));
  return (
    <section className="section" id="team">
      <div className="wrap">
        <SectionHead num="03" label="Команда" title={<>Люди <mark>за идеями</mark></>}>
          <p>Советники, руководство и отделы, которые двигают проекты Enactus EC вперёд.</p>
        </SectionHead>

        <div className="team-group team-intro" data-reveal>
          <div className="team-group-info">
            <h3>Information Session</h3>
            <p>Студенты Инженерного колледжа, наставники и наши кубки. Каждый новый участник делает команду сильнее.</p>
            <a className="link" href="#join">Стать частью команды</a>
          </div>
          <figure className="team-photo">
            <img src="/info-session.jpg" alt="Команда Enactus EC на Information Session" loading="lazy" width="1206" height="1605" />
          </figure>
        </div>

        {groups.map((g) => (
          <div className="team-group" id={`team-${g.id}`} key={g.id} data-reveal>
            <div className="team-group-info">
              <h3>{g.title}</h3>
              <p>{g.text}</p>
            </div>
            <PeopleList people={team.filter((p) => p.group === g.id)} />
          </div>
        ))}
      </div>
    </section>
  );
}

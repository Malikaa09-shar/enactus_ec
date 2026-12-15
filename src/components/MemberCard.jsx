// Карточка участника команды: фото (или буква), роль, имя и обязанности.
export default function MemberCard({ member }) {
  const duties = member.duties || (member.about ? [member.about] : []);
  return (
    <article className={`team-card team-card-photo${member.photo ? '' : ' team-card-compact'}`}>
      {member.photo ? (
          <div className="team-photo"><img src={member.photo} alt={member.name} loading="lazy" decoding="async" /></div>
      ) : (
        <div className="team-initial" aria-hidden="true">{member.name.slice(0, 1)}</div>
      )}
      <div className="team-card-body">
        <span className="team-role">{member.role}</span>
        {member.award && <span className="team-award">🏆 {member.award}</span>}
        <h3>{member.name}</h3>
        {duties.length > 0 && <ul className="team-duties">{duties.map((d) => <li key={d}>{d}</li>)}</ul>}
      </div>
    </article>
  );
}

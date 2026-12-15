import { sdgGoals } from '../data.js';

// Плитки Целей устойчивого развития ООН в стиле официальных значков:
// цветной квадрат, крупный номер и название цели.
export default function SdgBadges({ items = [], full = false }) {
  if (!items.length) return null;
  if (!full) {
    return (
      <div className="sdg-row" aria-label="Цели устойчивого развития ООН">
        {items.map(({ goal }) => (
          <span key={goal} className="sdg-mini" style={{ '--sdg': sdgGoals[goal].color }} title={`ЦУР ${goal}: ${sdgGoals[goal].title}`}>
            <b>{goal}</b><span>{sdgGoals[goal].short}</span>
          </span>
        ))}
      </div>
    );
  }
  return (
    <div className="sdg-list">
      {items.map(({ goal, why }) => (
        <article key={goal} className="sdg-card" style={{ '--sdg': sdgGoals[goal].color }}>
          <div className="sdg-square">
            <span className="sdg-square-top"><b>{goal}</b><span>{sdgGoals[goal].short}</span></span>
            <span className="sdg-square-ring" aria-hidden="true" />
          </div>
          <div className="sdg-card-body">
            <span className="sdg-label">ЦУР {goal}</span>
            <h3>{sdgGoals[goal].title}</h3>
            <p>{why}</p>
          </div>
        </article>
      ))}
    </div>
  );
}

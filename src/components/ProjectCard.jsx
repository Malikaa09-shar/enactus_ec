import { ArrowUpRight, Leaf, Car, ShieldCheck } from 'lucide-react';
import SdgBadges from './SdgBadges.jsx';
import { Link } from 'react-router-dom';

const iconByCategory = {
  Экология: Leaf,
  Транспорт: Car,
  Безопасность: ShieldCheck,
};

export default function ProjectCard({ project, index = 0 }) {
  const Icon = iconByCategory[project.category] || Leaf;

  return (
    <Link className={`project-card project-card-${(index % 3) + 1}${project.color ? ' project-card-colored' : ''}`} to={`/projects/${project.id}`} style={project.color ? { '--p-tint': project.color.tint, '--p-accent': project.color.accent } : undefined}>
      <div className="project-card-top">
        <span className="project-icon"><Icon size={21} strokeWidth={1.8} /></span>
        <span className="project-card-arrow"><ArrowUpRight size={18} /></span>
      </div>
      <span className="project-category">{project.category}</span>
      {project.stage && <span className="project-stage">{project.stage}</span>}
      <h3>{project.title}</h3>
      <p>{project.short}</p>
      <SdgBadges items={project.sdg} />
      <span className="project-card-more">О проекте <ArrowUpRight size={15} /></span>
    </Link>
  );
}

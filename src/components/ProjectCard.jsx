import { ArrowUpRight, Leaf, GraduationCap, HeartHandshake } from 'lucide-react';
import { Link } from 'react-router-dom';

const iconByCategory = {
  Экология: Leaf,
  Образование: GraduationCap,
  'Социальная поддержка': HeartHandshake,
};

export default function ProjectCard({ project, index = 0 }) {
  const Icon = iconByCategory[project.category] || Leaf;

  return (
    <Link className={`project-card project-card-${(index % 3) + 1}`} to={`/projects/${project.id}`}>
      <div className="project-card-top">
        <span className="project-icon"><Icon size={21} strokeWidth={1.8} /></span>
        <span className="project-card-arrow"><ArrowUpRight size={18} /></span>
      </div>
      <span className="project-category">{project.category}</span>
      <h3>{project.title}</h3>
      <p>{project.short}</p>
      <span className="project-card-more">О проекте <ArrowUpRight size={15} /></span>
    </Link>
  );
}

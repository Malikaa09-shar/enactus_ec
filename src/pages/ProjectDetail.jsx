import { ArrowLeft, ArrowRight, CircleHelp, Lightbulb, TrendingUp } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { partners, projects } from '../data.js';
import SdgBadges from '../components/SdgBadges.jsx';

export default function ProjectDetail() {
  const { id } = useParams();
  const project = projects.find((item) => item.id === id);

  if (!project) return <section className="section"><div className="container empty-state"><span className="eyebrow">404 · ПРОЕКТ НЕ НАЙДЕН</span><h1>Такого проекта пока нет</h1><Link className="button button-dark" to="/projects"><ArrowLeft size={16} /> Ко всем проектам</Link></div></section>;

  const details = [
    { Icon: CircleHelp, label: 'Проблема', text: project.problem },
    { Icon: Lightbulb, label: 'Решение', text: project.solution },
    { Icon: TrendingUp, label: 'Где сейчас проект', text: project.result },
  ];

  return (
    <>
      <section className="project-detail-hero" style={project.color ? { '--p-tint': project.color.tint, '--p-accent': project.color.accent } : undefined}><div className="container"><Link className="back-link" to="/projects"><ArrowLeft size={16} /> Все проекты</Link><span className="project-category">{project.category}</span>{project.stage && <span className="project-stage">{project.stage}</span>}<h1>{project.title}</h1><p>{project.short}</p></div></section>
      <section className="section"><div className="container">{project.note && <p className="data-note">{project.note}</p>}<div className="detail-grid">{details.map(({ Icon, label, text }, index) => <article className={`detail-card detail-card-${index + 1}`} key={label}><span className="detail-icon"><Icon size={21} /></span><h2>{label}</h2><p>{text}</p></article>)}</div>{partners.filter((x) => x.project === project.id).map((x) => <div className="project-partner" key={x.id}><span className="eyebrow">ПАРТНЁР ПРОЕКТА</span><p><strong>{x.name}</strong> ({x.type.toLowerCase()}) — {x.text.charAt(0).toLowerCase() + x.text.slice(1)}</p><Link className="text-link" to="/partners">Все партнёры <ArrowRight size={16} /></Link></div>)}{project.sdg && <div className="sdg-section"><span className="eyebrow">ЦЕЛИ УСТОЙЧИВОГО РАЗВИТИЯ ООН</span><h2>Вклад проекта в ЦУР</h2><SdgBadges items={project.sdg} full /></div>}<Link className="text-link section-link" to="/join">Хочу работать над проектом <ArrowRight size={16} /></Link></div></section>
    </>
  );
}

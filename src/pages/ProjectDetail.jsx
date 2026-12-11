import { ArrowLeft, ArrowRight, CircleHelp, Lightbulb, TrendingUp } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { projects } from '../data.js';

export default function ProjectDetail() {
  const { id } = useParams();
  const project = projects.find((item) => item.id === id);

  if (!project) return <section className="section"><div className="container empty-state"><span className="eyebrow">404 · ПРОЕКТ НЕ НАЙДЕН</span><h1>Такого проекта пока нет</h1><Link className="button button-dark" to="/projects"><ArrowLeft size={16} /> Ко всем проектам</Link></div></section>;

  const details = [
    { Icon: CircleHelp, label: 'Проблема', text: project.problem },
    { Icon: Lightbulb, label: 'Решение', text: project.solution },
    { Icon: TrendingUp, label: 'Как измерить результат', text: project.result },
  ];

  return (
    <>
      <section className="project-detail-hero"><div className="container"><Link className="back-link" to="/projects"><ArrowLeft size={16} /> Все проекты</Link><span className="project-category">{project.category}</span><h1>{project.title}</h1><p>{project.short}</p></div></section>
      <section className="section"><div className="container"><p className="data-note">Это пример описания для макета. Замените его на информацию о подтверждённом проекте команды.</p><div className="detail-grid">{details.map(({ Icon, label, text }, index) => <article className={`detail-card detail-card-${index + 1}`} key={label}><span className="detail-icon"><Icon size={21} /></span><h2>{label}</h2><p>{text}</p></article>)}</div><Link className="text-link section-link" to="/join">Хочу работать над проектом <ArrowRight size={16} /></Link></div></section>
    </>
  );
}

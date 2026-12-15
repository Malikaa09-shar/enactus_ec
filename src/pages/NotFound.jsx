import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function NotFound() {
  return <section className="section"><div className="container empty-state not-found"><span className="eyebrow">404 · СТРАНИЦА НЕ НАЙДЕНА</span><h1>Кажется, мы свернули не туда</h1><p>Такой страницы нет. Вернись на главную или продолжи знакомство с Enactus EC.</p><div className="hero-actions"><Link className="button button-dark" to="/"><ArrowLeft size={16} /> На главную</Link><Link className="button button-outline" to="/projects">Смотреть проекты <ArrowUpRight size={16} /></Link></div></div></section>;
}

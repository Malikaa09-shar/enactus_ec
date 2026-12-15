import { useMemo, useState } from 'react';
import CtaBand from '../components/CtaBand.jsx';
import { Search } from 'lucide-react';
import ProjectCard from '../components/ProjectCard.jsx';
import { categories, projects } from '../data.js';

export default function Projects() {
  const [selected, setSelected] = useState('Все');
  const [query, setQuery] = useState('');
  const filtered = useMemo(() => projects.filter((project) => {
    const matchesCategory = selected === 'Все' || project.category === selected;
    const matchesQuery = `${project.title} ${project.short}`.toLocaleLowerCase('ru').includes(query.trim().toLocaleLowerCase('ru'));
    return matchesCategory && matchesQuery;
  }), [selected, query]);

  return (
    <>
      <section className="page-hero"><div className="container page-hero-inner"><span className="eyebrow">ОТ ИДЕИ К ДЕЙСТВИЮ</span><h1>Проекты и идеи</h1><p>Инициативы, которые соединяют предприимчивость студентов с пользой для общества.</p></div></section>
      <section className="section"><div className="container">
        <div className="project-controls">
          <div className="filter-list" role="group" aria-label="Фильтр проектов">
            {['Все', ...categories].map((category) => <button key={category} type="button" className={selected === category ? 'filter-button is-active' : 'filter-button'} onClick={() => setSelected(category)} aria-pressed={selected === category}>{category}</button>)}
          </div>
          <label className="search-box"><Search size={17} /><span className="sr-only">Поиск по проектам</span><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Найти проект" /></label>
        </div>
        <p className="results-count" role="status" aria-live="polite" aria-atomic="true">Показано {filtered.length} из {projects.length} проектов</p>
        {filtered.length ? <div className="project-grid">{filtered.map((project, index) => <ProjectCard key={project.id} project={project} index={index} />)}</div> : <div className="empty-state"><h2>Ничего не нашлось</h2><p>Попробуй изменить запрос или выбрать другое направление.</p><button className="text-link-button" type="button" onClick={() => { setSelected('Все'); setQuery(''); }}>Сбросить фильтры</button></div>}
      </div></section>
      <CtaBand />
    </>
  );
}

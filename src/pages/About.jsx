import { ArrowRight, Globe2, HeartHandshake, Lightbulb, UsersRound } from 'lucide-react';
import { Link } from 'react-router-dom';
import CtaBand from '../components/CtaBand.jsx';
import SectionTitle from '../components/SectionTitle.jsx';

const values = [
  { Icon: Lightbulb, title: 'Предпринимательство', text: 'Мы ищем жизнеспособные решения и учимся превращать идею в дело.' },
  { Icon: HeartHandshake, title: 'Польза людям', text: 'В центре проекта — потребности людей и позитивные изменения.' },
  { Icon: UsersRound, title: 'Командная работа', text: 'Студенты, наставники и партнёры объединяются ради общей цели.' },
  { Icon: Globe2, title: 'Мировое движение', text: 'Enactus объединяет студенческие команды вокруг социального предпринимательства.' },
];

export default function About() {
  return (
    <>
      <section className="page-hero"><div className="container page-hero-inner"><span className="eyebrow">О ДВИЖЕНИИ</span><h1>Что такое Enactus?</h1><p>Международное студенческое движение, где предпринимательство становится способом создавать полезные изменения.</p></div></section>
      <section className="section about-video-section"><div className="container"><div className="about-video"><video src="/about-video.mp4" poster="/about-video-poster.jpg" controls playsInline preload="metadata" aria-label="Видео: что такое Enactus" /></div></div></section>
      <section className="section section-soft about-youtube-section"><div className="container"><div className="section-heading-row"><div><span className="eyebrow">ENACTUS KYRGYZSTAN · EXPO 2025</span><h2>Национальные соревнования</h2><p>Фрагмент видео начинается с 11-й секунды.</p></div></div><div className="youtube-video"><iframe src="https://www.youtube-nocookie.com/embed/GSGHyGlfILc?start=11&amp;rel=0" title="Национальные соревнования-2025 EXPO молодежных стартапов" loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen /></div><a className="youtube-source-link" href="https://www.youtube.com/watch?v=GSGHyGlfILc&amp;t=11s" target="_blank" rel="noreferrer">Открыть видео на YouTube с 11-й секунды ↗</a></div></section>
      <section className="section"><div className="container about-intro"><div><span className="eyebrow">ПРОСТЫМИ СЛОВАМИ</span><h2>Учимся, создавая решения</h2></div><div><p>Enactus помогает студентам находить общественные и экологические проблемы, собирать команду и разрабатывать для них устойчивые решения.</p><p>Участники получают практический опыт: изучают потребности людей, проверяют идеи, работают с наставниками и партнёрами, а затем оценивают результат.</p><Link className="text-link" to="/projects">Посмотреть примеры проектов <ArrowRight size={16} /></Link></div></div></section>
      <section className="section section-soft"><div className="container"><SectionTitle eyebrow="ЧТО НАС ОБЪЕДИНЯЕТ" title="Три опоры каждого проекта" /><div className="value-grid">{values.slice(0, 3).map(({ Icon, title, text }, index) => <article className="value-card" key={title}><span className="value-index">0{index + 1}</span><Icon size={24} /><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
      <section className="section"><div className="container movement-card"><div><span className="eyebrow">ENACTUS WORLDWIDE</span><h2>Локальные идеи.<br />Большие возможности.</h2></div><div><p>Команды Enactus работают в разных странах и образовательных учреждениях. Каждая команда начинает с того, что внимательно смотрит на потребности своего сообщества.</p><Link className="button button-dark" to="/team">Познакомиться с командой <ArrowRight size={16} /></Link></div></div></section>
      <CtaBand />
    </>
  );
}

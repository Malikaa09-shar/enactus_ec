import { useEffect } from 'react';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Hero from './sections/Hero.jsx';
import Stats from './sections/Stats.jsx';
import About from './sections/About.jsx';
import Manifesto from './sections/Manifesto.jsx';
import Projects from './sections/Projects.jsx';
import Team from './sections/Team.jsx';
import Achievements from './sections/Achievements.jsx';
import Partners from './sections/Partners.jsx';
import Join from './sections/Join.jsx';

// Сайт — одна страница. Пункты меню прокручивают к разделам.
// Старые адреса (/projects, /team/hr и т. п.) открывают нужный раздел.
const LEGACY = { about: 'about', projects: 'projects', team: 'team', achievements: 'achievements', partners: 'partners', join: 'join' };

function useLegacyPaths() {
  useEffect(() => {
    const [, first, second] = window.location.pathname.split('/');
    let target = LEGACY[first];
    if (first === 'projects' && second) target = `project-${second}`;
    if (first === 'team' && second) target = `team-${second}`;
    if (!target) {
      // ссылка вида site/#projects: раздел появляется после загрузки скрипта, поэтому листаем сами
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (id) requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
      return;
    }
    window.history.replaceState(null, '', `/${window.location.search}#${target}`);
    window.dispatchEvent(new HashChangeEvent('hashchange'));
    requestAnimationFrame(() => document.getElementById(target)?.scrollIntoView());
  }, []);
}

function useReveal() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const items = document.querySelectorAll('[data-reveal]');
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); }
    }), { rootMargin: '0px 0px -10% 0px' });
    // у списков с data-stagger элементы появляются по очереди
    document.querySelectorAll('[data-stagger]').forEach((list) => {
      [...list.children].forEach((child, i) => child.style.setProperty('--i', Math.min(i, 8)));
    });
    document.documentElement.classList.add('reveal-on');
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function useScrolled() {
  useEffect(() => {
    const on = () => document.documentElement.classList.toggle('scrolled', window.scrollY > 8);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
}

export default function App() {
  useLegacyPaths();
  useReveal();
  useScrolled();
  return (
    <>
      <a className="skip-link" href="#main">К содержимому</a>
      <Header />
      <main id="main" tabIndex="-1">
        <Hero />
        <Stats />
        <About />
        <Manifesto />
        <Projects />
        <Team />
        <Achievements />
        <Partners />
        <Join />
      </main>
      <Footer />
    </>
  );
}

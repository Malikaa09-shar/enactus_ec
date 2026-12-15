import { HeartHandshake, Lightbulb, UsersRound } from 'lucide-react';
import SectionHead from './SectionHead.jsx';

const principles = [
  { Icon: Lightbulb, title: 'Предпринимательство', text: 'Ищем жизнеспособные решения и учимся превращать идею в дело.' },
  { Icon: HeartHandshake, title: 'Польза людям', text: 'В центре проекта — потребности людей и позитивные изменения.' },
  { Icon: UsersRound, title: 'Командная работа', text: 'Студенты, наставники и партнёры объединяются ради общей цели.' },
];

const approach = [
  { title: 'Замечаем проблему', text: 'Слушаем людей и исследуем, что можно изменить вокруг.' },
  { title: 'Проверяем идею', text: 'Создаём решение и думаем, как сделать его устойчивым.' },
  { title: 'Измеряем пользу', text: 'Смотрим на результаты, учимся и развиваем проект.' },
];

export default function About() {
  return (
    <section className="section" id="about">
      <div className="wrap">
        <SectionHead num="01" label="Об Enactus" title={<>Учимся, <mark>создавая</mark> решения</>}>
          <p>Enactus — международное студенческое движение. Студенты находят общественные и экологические проблемы, собирают команду и разрабатывают для них устойчивые решения вместе с наставниками и партнёрами.</p>
        </SectionHead>

        <div className="about-grid">
          <div className="video video-accent" data-reveal>
            <video src="/about-video.mp4" poster="/about-video-poster.jpg" controls playsInline preload="none" aria-label="Видео: что такое Enactus" />
          </div>
          <div className="about-lists" data-reveal>
            <h3 className="list-title">Принципы</h3>
            <dl className="def-list" data-stagger>
              {principles.map(({ Icon, title, text }) => <div key={title}><dt><span className="line-icon" aria-hidden="true"><Icon size={16} /></span>{title}</dt><dd>{text}</dd></div>)}
            </dl>
            <h3 className="list-title">Как работаем</h3>
            <ol className="num-list" data-stagger>
              {approach.map((a) => <li key={a.title}><strong>{a.title}</strong><span>{a.text}</span></li>)}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

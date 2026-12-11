import { ArrowRight, Handshake, Lightbulb, PackageCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import SectionTitle from '../components/SectionTitle.jsx';

const ways = [
  { Icon: Lightbulb, title: 'Экспертиза', text: 'Поделиться опытом, дать обратную связь или стать наставником команды.' },
  { Icon: PackageCheck, title: 'Ресурсы', text: 'Помочь с материалами, пространством или инструментами для проекта.' },
  { Icon: Handshake, title: 'Партнёрство', text: 'Вместе проверить идею и создать устойчивый социальный проект.' },
];

export default function Partners() {
  return (
    <>
      <section className="page-hero"><div className="container page-hero-inner"><span className="eyebrow">ВМЕСТЕ БОЛЬШЕ</span><h1>Партнёрам</h1><p>Поддержка бизнеса и сообщества помогает студенческим идеям стать работающими решениями.</p></div></section>
      <section className="section"><div className="container"><SectionTitle eyebrow="КАК ПОМОЧЬ" title="Ваш опыт может изменить проект" text="Можно начать с небольшого шага — поделиться знаниями, ресурсами или временем." /><div className="value-grid">{ways.map(({ Icon, title, text }) => <article className="value-card" key={title}><Icon size={24} /><h3>{title}</h3><p>{text}</p></article>)}</div><p className="data-note partner-note">Контактные данные команды появятся после согласования. Пока можно изучить направления или анкету вступления.</p><div className="partner-actions"><Link className="button button-dark" to="/projects">Посмотреть проекты <ArrowRight size={16} /></Link><Link className="button button-outline" to="/join">Связаться с командой</Link></div></div></section>
    </>
  );
}

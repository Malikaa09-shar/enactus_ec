import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import Globe from '../components/Globe.jsx';
import ContactLinks from '../components/ContactLinks.jsx';
import Stepper from '../components/Stepper.jsx';
import { hrWhatsapp, teamGroups } from '../data.js';

const joinDepts = teamGroups.filter((g) => g.id === 'pr' || g.id === 'hr');

const emptyForm = { name: '', group: '', phone: '', reason: '' };
const joiningSteps = [
  { title: 'Оставь заявку', text: 'Расскажи, какая проблема тебя волнует.' },
  { title: 'Пройди интервью', text: 'Короткая встреча с капитаном команды.' },
  { title: 'Выбери проект', text: 'Присоединяйся к проекту или предложи свой.' },
];

export default function Join() {
  const [params] = useSearchParams();
  const [dept, setDept] = useState(() => (joinDepts.some((d) => d.id === params.get('dept')) ? params.get('dept') : ''));
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [waUrl, setWaUrl] = useState('');

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: '' }));
  }

  function validate() {
    const next = {};
    if (form.name.trim().length < 3) next.name = 'Укажи имя и фамилию.';
    if (!form.group.trim()) next.group = 'Укажи свою группу.';
    const phone = form.phone.replace(/[\s()-]/g, '');
    if (!phone) next.phone = 'Укажи номер телефона.';
    else if (!/^(\+996|0)\d{9}$/.test(phone)) next.phone = 'Формат: +996 555 123 456.';
    if (form.reason.trim().length < 20) next.reason = 'Напиши не менее 20 символов.';
    return next;
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    const firstInvalid = Object.keys(nextErrors)[0];
    if (firstInvalid) {
      document.getElementById(firstInvalid)?.focus();
      return;
    }
    // Готовим сообщение для HR и открываем WhatsApp — человеку остаётся нажать «Отправить».
    const message = [
      'Здравствуйте! Хочу вступить в команду Enactus EC.',
      '',
      `Имя и фамилия: ${form.name.trim()}`,
      `Группа: ${form.group.trim()}`,
      `Интересующий отдел: ${joinDepts.find((d) => d.id === dept)?.title || 'пока не знаю'}`,
      `Телефон: ${form.phone.trim()}`,
      `Почему хочу присоединиться: ${form.reason.trim()}`,
    ].join('\n');
    const url = `https://wa.me/${hrWhatsapp}?text=${encodeURIComponent(message)}`;
    setWaUrl(url);
    setSubmitted(true);
    window.open(url, '_blank', 'noopener');
  }

  return (
    <>
      <section className="page-hero page-hero-planet"><Globe className="join-globe" /><div className="container page-hero-inner"><span className="eyebrow">ТВОЙ СЛЕДУЮЩИЙ ШАГ</span><h1>Присоединяйся к Enactus</h1><p>Не нужно приходить с готовой идеей — достаточно интереса к людям, проектам и новым возможностям.</p></div></section>
      <section className="section stepper-section"><div className="container"><h2 className="stepper-title">Три шага <em>в команду</em></h2><Stepper steps={joiningSteps} /></div></section>
      <section className="section"><div className="container join-layout">
        <div className="join-info"><span className="eyebrow">ШАГ 1</span><h2>Оставь заявку</h2><p className="join-info-text">Заполни анкету — она сразу уйдёт HR-отделу в WhatsApp. После этого мы пригласим тебя на короткую встречу с капитаном команды, а потом ты выберешь проект или предложишь свой.</p></div>
        {submitted ? <div className="form-card form-success" role="status"><CheckCircle2 size={44} /><span className="eyebrow">ГОТОВО</span><h2>Остался один шаг</h2><p>Мы открыли WhatsApp с готовым сообщением для HR-отдела Enactus EC. Нажми там «Отправить» — и заявка у нас. Если WhatsApp не открылся, нажми кнопку ниже.</p><a className="button button-lime wa-button" href={waUrl} target="_blank" rel="noreferrer">Открыть WhatsApp</a><button className="button button-dark" type="button" onClick={() => { setSubmitted(false); setForm(emptyForm); setWaUrl(''); }}>Заполнить ещё раз</button></div> : <form className="form-card" onSubmit={handleSubmit} noValidate>
          <span className="eyebrow">АНКЕТА УЧАСТНИКА</span><h2>Давай знакомиться</h2>
          <FormField label="Имя и фамилия" name="name" value={form.name} onChange={updateField} error={errors.name} placeholder="Например, Айгерим Асанова" autoComplete="name" />
          <FormField label="Группа" name="group" value={form.group} onChange={updateField} error={errors.group} placeholder="Например, SE-23" />
          <div className="field"><label htmlFor="dept">В какой отдел хочешь?</label><select id="dept" name="dept" value={dept} onChange={(e) => setDept(e.target.value)}><option value="">Пока не знаю — помогите выбрать</option>{joinDepts.map((d) => <option key={d.id} value={d.id}>{d.title}</option>)}</select><small className="field-hint">Если пока не определился, HR поможет выбрать направление.</small></div>
          <FormField label="Телефон" name="phone" type="tel" value={form.phone} onChange={updateField} error={errors.phone} placeholder="+996 555 123 456" autoComplete="tel" />
          <FormField label="Почему хочешь присоединиться?" name="reason" value={form.reason} onChange={updateField} error={errors.reason} placeholder="Расскажи, что тебе интересно и чему хочешь научиться" textarea />
          <p className="form-privacy">После нажатия откроется WhatsApp с готовым сообщением для HR-отдела Enactus EC. Заявка уйдёт, когда ты нажмёшь «Отправить» в WhatsApp. Данные нужны только, чтобы с тобой связаться.</p>
          <button className="button button-dark form-submit" type="submit">Отправить в WhatsApp <ArrowRight size={17} /></button>
        </form>}
      </div></section>
      <section className="section contact-section"><div className="container contact-card">
        <div><span className="eyebrow">ОСТАЛИСЬ ВОПРОСЫ?</span><h2>Напиши нам</h2><p>Ответим на вопросы о команде, проектах и о том, как присоединиться.</p></div>
        <ContactLinks variant="grid" />
      </div></section>
    </>
  );
}

function FormField({ label, name, value, onChange, error, placeholder, type = 'text', textarea = false, autoComplete }) {
  const describedBy = error ? `${name}-error` : undefined;
  const shared = { id: name, name, value, onChange, placeholder, required: true, 'aria-invalid': Boolean(error), 'aria-describedby': describedBy, autoComplete };
  return <div className="field"><label htmlFor={name}>{label}</label>{textarea ? <textarea {...shared} rows="4" /> : <input {...shared} type={type} inputMode={type === 'tel' ? 'tel' : undefined} />}{error && <p className="field-error" id={`${name}-error`} role="alert">{error}</p>}</div>;
}

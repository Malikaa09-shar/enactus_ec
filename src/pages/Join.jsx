import { useState } from 'react';
import { ArrowRight, CheckCircle2, Compass, UsersRound, Wrench } from 'lucide-react';

const emptyForm = { name: '', group: '', phone: '', reason: '' };
const joiningSteps = [
  { Icon: Compass, title: 'Расскажи о себе', text: 'Заполни короткую анкету и поделись тем, что тебе интересно.' },
  { Icon: UsersRound, title: 'Познакомься с командой', text: 'Обсуди идеи, ожидания и возможные роли.' },
  { Icon: Wrench, title: 'Попробуй себя в проекте', text: 'Выбери направление и начни с небольшой практической задачи.' },
];

export default function Join() {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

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
    if (Object.keys(nextErrors).length === 0) setSubmitted(true);
  }

  return (
    <>
      <section className="page-hero"><div className="container page-hero-inner"><span className="eyebrow">ТВОЙ СЛЕДУЮЩИЙ ШАГ</span><h1>Присоединяйся к Enactus</h1><p>Не нужно приходить с готовой идеей — достаточно интереса к людям, проектам и новым возможностям.</p></div></section>
      <section className="section"><div className="container join-layout">
        <div className="join-info"><span className="eyebrow">ТРИ ШАГА</span><h2>Как попасть в команду</h2><div className="join-steps">{joiningSteps.map(({ Icon, title, text }, index) => <article className="join-step" key={title}><span className="join-step-number">0{index + 1}</span><div><h3><Icon size={18} /> {title}</h3><p>{text}</p></div></article>)}</div></div>
        {submitted ? <div className="form-card form-success" role="status"><CheckCircle2 size={44} /><span className="eyebrow">ГОТОВО</span><h2>Анкета заполнена</h2><p>Это демо-версия: данные никуда не отправлены и не сохранены. Перед публикацией сайта нужно подключить форму к команде.</p><button className="button button-dark" type="button" onClick={() => { setSubmitted(false); setForm(emptyForm); }}>Заполнить ещё раз</button></div> : <form className="form-card" onSubmit={handleSubmit} noValidate>
          <span className="eyebrow">АНКЕТА УЧАСТНИКА</span><h2>Давай знакомиться</h2>
          <FormField label="Имя и фамилия" name="name" value={form.name} onChange={updateField} error={errors.name} placeholder="Например, Айгерим Асанова" autoComplete="name" />
          <FormField label="Группа" name="group" value={form.group} onChange={updateField} error={errors.group} placeholder="Например, SE-23" />
          <FormField label="Телефон" name="phone" type="tel" value={form.phone} onChange={updateField} error={errors.phone} placeholder="+996 555 123 456" autoComplete="tel" />
          <FormField label="Почему хочешь присоединиться?" name="reason" value={form.reason} onChange={updateField} error={errors.reason} placeholder="Расскажи, что тебе интересно и чему хочешь научиться" textarea />
          <p className="form-privacy">Поля проверяются в браузере. Эта анкета пока не передаёт и не сохраняет твои данные.</p>
          <button className="button button-dark form-submit" type="submit">Продолжить <ArrowRight size={17} /></button>
        </form>}
      </div></section>
    </>
  );
}

function FormField({ label, name, value, onChange, error, placeholder, type = 'text', textarea = false, autoComplete }) {
  const describedBy = error ? `${name}-error` : undefined;
  const shared = { id: name, name, value, onChange, placeholder, 'aria-invalid': Boolean(error), 'aria-describedby': describedBy, autoComplete };
  return <div className="field"><label htmlFor={name}>{label}</label>{textarea ? <textarea {...shared} rows="4" /> : <input {...shared} type={type} inputMode={type === 'tel' ? 'tel' : undefined} />}{error && <p className="field-error" id={`${name}-error`} role="alert">{error}</p>}</div>;
}

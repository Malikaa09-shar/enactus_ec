import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import SectionHead from './SectionHead.jsx';
import { hrWhatsapp, teamGroups } from '../data.js';

const joinDepts = teamGroups.filter((g) => g.id === 'pr' || g.id === 'hr');
const emptyForm = { name: '', group: '', phone: '', reason: '' };
const steps = [
  { title: 'Оставь заявку', text: 'Расскажи о себе и о том, что тебя волнует.' },
  { title: 'Пройди интервью', text: 'Короткая встреча с капитаном команды.' },
  { title: 'Выбери проект', text: 'Присоединяйся к проекту или предложи свой.' },
];

function initialDept() {
  const d = new URLSearchParams(window.location.search).get('dept');
  return joinDepts.some((x) => x.id === d) ? d : '';
}

export default function Join() {
  const [dept, setDept] = useState(initialDept);
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [waUrl, setWaUrl] = useState('');

  function updateField(event) {
    const { name, value } = event.target;
    setForm((f) => ({ ...f, [name]: value }));
    setErrors((e) => ({ ...e, [name]: '' }));
  }

  function validate() {
    const next = {};
    if (form.name.trim().length < 3) next.name = 'Укажи имя и фамилию.';
    if (!form.group.trim()) next.group = 'Укажи свою группу.';
    const phone = form.phone.replace(/[\s()-]/g, '');
    if (!phone) next.phone = 'Укажи номер телефона.';
    else if (!/^\+?\d{9,15}$/.test(phone)) next.phone = 'Укажи номер с кодом страны, например +996 555 123 456.';
    if (form.reason.trim().length < 10) next.reason = 'Напиши хотя бы одно предложение — так HR поймёт, что тебе интересно.';
    return next;
  }

  function handleSubmit(event) {
    event.preventDefault();
    const next = validate();
    setErrors(next);
    const firstInvalid = ['name', 'group', 'phone', 'reason'].find((k) => next[k]);
    if (firstInvalid) {
      requestAnimationFrame(() => document.getElementById(firstInvalid)?.focus());
      return;
    }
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
    window.open(url, '_blank', 'noopener');
  }

  return (
    <section className="section section-alt" id="join">
      <div className="wrap">
        <SectionHead num="06" label="Вступить" title={<>Присоединяйся к <mark>Enactus EC</mark></>}>
          <p>Не нужно приходить с готовой идеей — достаточно интереса к людям, проектам и новым возможностям.</p>
        </SectionHead>

        <div className="join-grid">
          <div data-reveal>
            <ol className="steps steps-line" data-stagger>
              {steps.map((s, i) => (
                <li key={s.title}><span className="step-num">{i + 1}</span><div><strong>{s.title}</strong><p>{s.text}</p></div></li>
              ))}
            </ol>
            <div className="privacy">
              <p><strong>Куда уйдёт заявка.</strong> В WhatsApp HR-отдела Enactus EC — <a href="tel:+996701395050">+996 701 395 050</a>. Откроется WhatsApp с готовым сообщением, останется нажать «Отправить».</p>
              <p><strong>Кто увидит данные.</strong> Только HR-отдел команды — чтобы связаться с тобой и пригласить на интервью. Попроси — и мы удалим переписку.</p>
            </div>
          </div>

          {waUrl ? (
            <div className="form form-done" role="status" data-reveal>
              <span className="done-icon"><Check size={22} /></span>
              <h3>Остался один шаг</h3>
              <p>Мы открыли WhatsApp с готовым сообщением для HR-отдела. Нажми там «Отправить» — и заявка у нас.</p>
              <a className="btn btn-primary" href={waUrl} target="_blank" rel="noreferrer">Открыть WhatsApp</a>
              <p className="small">WhatsApp не открылся? Позвони или напиши HR: <a href="tel:+996701395050">+996 701 395 050</a> · <a href="https://t.me/+996701395050" target="_blank" rel="noreferrer">Telegram</a></p>
            </div>
          ) : (
            <form className="form" onSubmit={handleSubmit} noValidate data-reveal>
              <Field label="Имя и фамилия" name="name" value={form.name} onChange={updateField} error={errors.name} placeholder="Айгерим Асанова" autoComplete="name" />
              <Field label="Группа" name="group" value={form.group} onChange={updateField} error={errors.group} placeholder="SE-23" />
              <div className="field">
                <label htmlFor="dept">Отдел</label>
                <select id="dept" value={dept} onChange={(e) => setDept(e.target.value)}>
                  <option value="">Пока не знаю — помогите выбрать</option>
                  {joinDepts.map((d) => <option key={d.id} value={d.id}>{d.title}</option>)}
                </select>
              </div>
              <Field label="Телефон" name="phone" type="tel" value={form.phone} onChange={updateField} error={errors.phone} placeholder="+996 555 123 456" autoComplete="tel" hint="С кодом страны" />
              <Field label="Почему хочешь присоединиться?" name="reason" value={form.reason} onChange={updateField} error={errors.reason} placeholder="Что тебе интересно и чему хочешь научиться" textarea />
              <button className="btn btn-accent btn-block" type="submit">Отправить в WhatsApp <ArrowRight size={16} /></button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function Field({ label, name, value, onChange, error, placeholder, type = 'text', textarea = false, autoComplete, hint }) {
  const describedBy = [hint && `${name}-hint`, error && `${name}-error`].filter(Boolean).join(' ') || undefined;
  const shared = { id: name, name, value, onChange, placeholder, autoComplete, 'aria-invalid': Boolean(error), 'aria-describedby': describedBy };
  return (
    <div className={error ? 'field has-error' : 'field'}>
      <label htmlFor={name}>{label}{hint && <span className="field-hint" id={`${name}-hint`}> · {hint}</span>}</label>
      {textarea ? <textarea {...shared} rows="4" /> : <input {...shared} type={type} inputMode={type === 'tel' ? 'tel' : undefined} />}
      {error && <p className="field-error" id={`${name}-error`} role="alert">{error}</p>}
    </div>
  );
}

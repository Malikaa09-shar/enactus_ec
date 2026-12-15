// Горизонтальные шаги с номерами в кружках и линиями между ними (как на сайте колледжа).
export default function Stepper({ steps }) {
  return (
    <ol className="stepper">
      {steps.map((s, i) => (
        <li className={`stepper-item stepper-item-${i + 1}`} key={s.title}>
          <div className="stepper-head"><span className="stepper-dot">{i + 1}</span>{i < steps.length - 1 && <span className="stepper-line" aria-hidden="true" />}</div>
          <h3>{s.title}</h3>
          <p>{s.text}</p>
        </li>
      ))}
    </ol>
  );
}

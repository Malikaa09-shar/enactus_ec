// Заголовок раздела: слева номер и название раздела (и крупный контурный номер),
// справа заголовок и вводный текст.
export default function SectionHead({ num, label, title, children }) {
  return (
    <div className="section-head" data-reveal>
      <div className="section-side">
        <p className="section-label"><span>{num}</span>{label}</p>
        <span className="section-bignum" aria-hidden="true">{num}</span>
      </div>
      <div>
        <h2>{title}</h2>
        {children && <div className="section-intro">{children}</div>}
      </div>
    </div>
  );
}

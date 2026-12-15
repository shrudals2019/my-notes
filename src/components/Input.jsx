// label, error를 받아 표시. multiline이면 textarea
export default function Input({ label, id, error, multiline = false, ...rest }) {
  const Field = multiline ? 'textarea' : 'input';
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <Field id={id} className={error ? 'invalid' : ''} {...rest} />
      {error && <p className="error-text">{error}</p>}
    </div>
  );
}

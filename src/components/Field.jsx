import { currencySymbol } from '../utils/format';

export default function Field({ field, value, error, onChange, onBlur, prefix, children }) {
  const hintId = `${field.id}-note`;

  return (
    <div className={`field${error ? ' field--invalid' : ''}`}>
      <label className="field__label" htmlFor={field.id}>
        {field.label}
      </label>

      <div className="field__control">
        {prefix && <span className="field__affix">{currencySymbol}</span>}
        <input
          id={field.id}
          name={field.id}
          type="text"
          inputMode={field.inputMode}
          autoComplete="off"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          onBlur={onBlur}
          aria-invalid={Boolean(error)}
          aria-describedby={hintId}
        />
        {field.suffix && <span className="field__affix">{field.suffix}</span>}
        {children}
      </div>

      <p id={hintId} className="field__note" role={error ? 'alert' : undefined}>
        {error || field.hint}
      </p>
    </div>
  );
}

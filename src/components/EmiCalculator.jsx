import { useMemo, useState } from 'react';
import {
  COPY,
  FIELDS,
  TENURE_UNITS,
  DEFAULT_TENURE_UNIT,
} from '../config/loanConfig';
import { calculateEmi } from '../utils/emi';
import { parseNumber, validateField } from '../utils/validate';
import { formatCurrency, formatShare } from '../utils/format';
import Field from './Field';

const findUnit = (id) => TENURE_UNITS.find((unit) => unit.id === id);
const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

export default function EmiCalculator() {
  const initialUnit = findUnit(DEFAULT_TENURE_UNIT);

  const [unitId, setUnitId] = useState(initialUnit.id);
  const [values, setValues] = useState({
    amount: String(FIELDS.amount.defaultValue),
    rate: String(FIELDS.rate.defaultValue),
    tenure: String(initialUnit.defaultValue),
  });
  const [touched, setTouched] = useState({});

  const unit = findUnit(unitId);

  // Tenure limits come from the selected unit.
  const fields = useMemo(
    () => ({ ...FIELDS, tenure: { ...FIELDS.tenure, min: unit.min, max: unit.max } }),
    [unit]
  );

  const errors = useMemo(
    () =>
      Object.fromEntries(
        Object.keys(fields).map((key) => [key, validateField(fields[key], values[key])])
      ),
    [fields, values]
  );

  const isValid = Object.values(errors).every((message) => message === '');

  const result = useMemo(() => {
    if (!isValid) return null;
    return calculateEmi({
      principal: parseNumber(values.amount),
      annualRate: parseNumber(values.rate),
      months: parseNumber(values.tenure) * unit.months,
    });
  }, [isValid, values, unit]);

  const setValue = (key) => (next) => setValues((prev) => ({ ...prev, [key]: next }));
  const markTouched = (key) => () => setTouched((prev) => ({ ...prev, [key]: true }));
  const visibleError = (key) => (touched[key] ? errors[key] : '');

  const changeUnit = (nextId) => {
    if (nextId === unitId) return;
    const next = findUnit(nextId);
    const current = parseNumber(values.tenure);

    const converted = Number.isNaN(current)
      ? next.defaultValue
      : clamp(Math.round((current * unit.months) / next.months), next.min, next.max);

    setUnitId(nextId);
    setValues((prev) => ({ ...prev, tenure: String(converted) }));
  };

  return (
    <section className="calc">
      <div className="calc__form">
        <h2 className="calc__heading">{COPY.formHeading}</h2>

        <Field
          field={fields.amount}
          value={values.amount}
          error={visibleError('amount')}
          onChange={setValue('amount')}
          onBlur={markTouched('amount')}
          prefix
        />

        <Field
          field={fields.rate}
          value={values.rate}
          error={visibleError('rate')}
          onChange={setValue('rate')}
          onBlur={markTouched('rate')}
        />

        <Field
          field={fields.tenure}
          value={values.tenure}
          error={visibleError('tenure')}
          onChange={setValue('tenure')}
          onBlur={markTouched('tenure')}
        >
          <div className="unit" role="group" aria-label={COPY.tenureUnitLabel}>
            {TENURE_UNITS.map((option) => (
              <button
                key={option.id}
                type="button"
                className={`unit__btn${option.id === unitId ? ' unit__btn--on' : ''}`}
                aria-pressed={option.id === unitId}
                onClick={() => changeUnit(option.id)}
              >
                {option.label}
              </button>
            ))}
          </div>
        </Field>
      </div>

      <div className="calc__result" aria-live="polite">
        <h2 className="calc__heading calc__heading--light">{COPY.resultHeading}</h2>

        {result ? (
          <>
            <p className="emi">{formatCurrency(result.emi)}</p>

            <dl className="ledger">
              <div>
                <dt>{COPY.principalLabel}</dt>
                <dd>{formatCurrency(parseNumber(values.amount))}</dd>
              </div>
              <div>
                <dt>{COPY.interestLabel}</dt>
                <dd>{formatCurrency(result.totalInterest)}</dd>
              </div>
              <div>
                <dt>{COPY.totalLabel}</dt>
                <dd>{formatCurrency(result.totalPayable)}</dd>
              </div>
            </dl>

            <div className="split">
              <p className="split__label">{COPY.splitLabel}</p>
              <div className="split__bar">
                <span className="split__part split__part--principal" style={{ width: `${result.principalShare}%` }} />
                <span className="split__part split__part--interest" style={{ width: `${result.interestShare}%` }} />
              </div>
              <p className="split__legend">
                <span className="split__key split__key--principal">
                  {COPY.principalLabel} {formatShare(result.principalShare)}
                </span>
                <span className="split__key split__key--interest">
                  {COPY.interestLabel} {formatShare(result.interestShare)}
                </span>
              </p>
            </div>
          </>
        ) : (
          <p className="pending">{COPY.pending}</p>
        )}
      </div>
    </section>
  );
}

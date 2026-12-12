import { MESSAGES } from '../config/loanConfig';
import { formatNumber } from './format';

const fill = (template, values) =>
  template.replace(/\{(\w+)\}/g, (_, key) => values[key]);

export function parseNumber(raw) {
  const cleaned = String(raw).replace(/[,\s]/g, '');
  return cleaned === '' ? NaN : Number(cleaned);
}

// Returns an error message, or an empty string when the value is valid.
export function validateField(field, raw) {
  const values = {
    label: field.label,
    min: formatNumber(field.min),
    max: formatNumber(field.max),
  };
  const text = String(raw).trim();
  if (text === '') return fill(MESSAGES.required, values);

  const value = parseNumber(text);
  if (Number.isNaN(value)) return fill(MESSAGES.notNumber, values);
  if (field.integer && !Number.isInteger(value)) return fill(MESSAGES.wholeNumber, values);
  if (value < field.min) return fill(MESSAGES.tooLow, values);
  if (value > field.max) return fill(MESSAGES.tooHigh, values);
  return '';
}

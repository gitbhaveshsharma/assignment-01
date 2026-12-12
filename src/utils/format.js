import { LOCALE } from '../config/loanConfig';

const currencyFormatter = new Intl.NumberFormat(LOCALE.locale, {
  style: 'currency',
  currency: LOCALE.currency,
  maximumFractionDigits: 0,
});

const numberFormatter = new Intl.NumberFormat(LOCALE.locale);

export const formatCurrency = (value) => currencyFormatter.format(value);
export const formatNumber = (value) => numberFormatter.format(value);

export const currencySymbol = currencyFormatter
  .formatToParts(0)
  .find((part) => part.type === 'currency').value;

export const formatShare = (value) => `${Math.round(value)}%`;

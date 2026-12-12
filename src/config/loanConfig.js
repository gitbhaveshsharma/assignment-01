// Single source of truth for limits, defaults, copy and contact details.
// Change values here; no component contains hard-coded numbers or text.

export const LOCALE = { locale: "en-IN", currency: "INR" };

export const FIELDS = {
  amount: {
    id: "amount",
    label: "Loan amount",
    min: 10000,
    max: 10000000,
    defaultValue: 500000,
    integer: false,
    inputMode: "numeric",
    hint: "Principal you plan to borrow",
  },
  rate: {
    id: "rate",
    label: "Interest rate",
    suffix: "% per year",
    min: 0.1,
    max: 40,
    defaultValue: 10.5,
    integer: false,
    inputMode: "decimal",
    hint: "Annual rate, reducing balance",
  },
  tenure: {
    id: "tenure",
    label: "Tenure",
    integer: true,
    inputMode: "numeric",
    hint: "Length of the repayment period",
  },
};

// Limits for tenure depend on the unit the user picks.
export const TENURE_UNITS = [
  { id: "years", label: "Years", months: 12, min: 1, max: 30, defaultValue: 5 },
  {
    id: "months",
    label: "Months",
    months: 1,
    min: 6,
    max: 360,
    defaultValue: 60,
  },
];
export const DEFAULT_TENURE_UNIT = "years";

export const MESSAGES = {
  required: "{label} is required.",
  notNumber: "{label} must be a number.",
  wholeNumber: "{label} must be a whole number.",
  tooLow: "{label} must be at least {min}.",
  tooHigh: "{label} must not exceed {max}.",
};

export const COPY = {
  title: "Loan EMI calculator",
  subtitle:
    "Work out your monthly instalment and what the loan costs in interest.",
  formHeading: "Loan details",
  resultHeading: "Monthly EMI",
  principalLabel: "Principal",
  interestLabel: "Total interest",
  totalLabel: "Total payable",
  splitLabel: "Where your payments go",
  pending: "Fix the highlighted fields to see your EMI.",
  tenureUnitLabel: "Tenure unit",
  contactHeading: "Built by",
};

export const CONTACT = {
  name: "Bhavesh Sharma",
  role: "Full Stack Developer",
  phone: "+91 9650168435",
  website: "github.com/gitbhaveshsharma",
};

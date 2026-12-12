# Loan EMI calculator

A small React component that takes a loan amount, annual interest rate and tenure, validates them, and shows the monthly EMI, total interest and total payable.

## Run locally

```bash
npm install
npm run dev
```

Build for production with `npm run build`.

## How it works

EMI = P x r x (1 + r)^n / ((1 + r)^n - 1)

- P is the principal
- r is the monthly rate (annual rate / 12 / 100)
- n is the tenure in months

A zero rate falls back to P / n. Total payable is EMI x n, and total interest is total payable minus P.

## Validation

Each field is checked for: empty value, non-numeric input, whole numbers only (tenure), minimum and maximum. Errors appear once a field is left, and results stay hidden until every field is valid.

## Structure

```
src/
  config/loanConfig.js     limits, defaults, tenure units, messages, copy, contact
  utils/emi.js             EMI maths
  utils/validate.js        parsing and validation
  utils/format.js          locale-aware currency and number formatting
  components/Field.jsx     labelled input with hint or error
  components/EmiCalculator.jsx
  components/ContactCard.jsx
  styles.css
```

Limits, defaults, currency, copy and contact details all live in `src/config/loanConfig.js`. To change the loan limits or the currency, edit that file only.

## Deploy or share

- GitHub: create a repository and push this folder.
- CodeSandbox: choose Import from GitHub, or upload the project folder.

## Contact

Bhavesh Sharma, Full Stack Developer
Phone: +91 9650168435
Web: mentoracity.com

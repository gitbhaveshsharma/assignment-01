const MONTHS_PER_YEAR = 12;
const PERCENT = 100;

// EMI = P * r * (1 + r)^n / ((1 + r)^n - 1), r = monthly rate, n = months.
export function calculateEmi({ principal, annualRate, months }) {
  const monthlyRate = annualRate / MONTHS_PER_YEAR / PERCENT;

  const emi =
    monthlyRate === 0
      ? principal / months
      : (principal * monthlyRate * (1 + monthlyRate) ** months) /
        ((1 + monthlyRate) ** months - 1);

  const totalPayable = emi * months;
  const totalInterest = totalPayable - principal;

  return {
    emi,
    totalPayable,
    totalInterest,
    principalShare: (principal / totalPayable) * PERCENT,
    interestShare: (totalInterest / totalPayable) * PERCENT,
  };
}

// utils/calculators.js — rental cost and affordability. Pure functions, easy to test.
export function calcRental(price, service = 0, agencyPct = 10, legalPct = 5, caution = 0) {
  const agency = Math.round(price * agencyPct / 100);
  const legal = Math.round(price * legalPct / 100);
  const total = price + service + agency + legal + caution;
  return { rent: price, service, agency, legal, caution, total, monthly: Math.round(total / 12) };
}
export function affordability(monthlyIncome) {
  const maxRentYear = monthlyIncome * 12 * 0.30;
  const maxRentMonth = monthlyIncome * 0.30;
  return { maxRentMonth: Math.round(maxRentMonth), maxRentYear: Math.round(maxRentYear) };
}

export function costCalculator(amount) {
  const FEE = 3;
  const INTEREST = 0.01;

  const value = Number(amount);
  return value + FEE + (value * INTEREST);
}

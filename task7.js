export function rubricPerfect(score) {
  const value = Number(score);

  if (value === 11) return "Perfect";
  if (value > 8) return "Excellent";
  if (value >= 5) return "Pass";
  return "Fail";
}

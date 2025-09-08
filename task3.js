// task3.js
export function ageCalculator(year, month, day) {
  const today = new Date();
  let age = today.getFullYear() - Number(year);

  const m = today.getMonth() + 1;
  const d = today.getDate();

  if (m < Number(month) || (m === Number(month) && d < Number(day))) {
    age--;
  }
  return age;
}

export function rubricPassFail(score) {
  const value = Number(score);

  return value >= 5 ? "Pass" : "Fail";
}

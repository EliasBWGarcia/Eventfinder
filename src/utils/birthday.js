export function formatBirthday(text) {
  const digits = text.replace(/\D/g, "");
  return [digits.slice(0, 2), digits.slice(2, 4), digits.slice(4, 8)]
    .filter(Boolean)
    .join(".");
}

export function isValidBirthday(text) {
  if (text.length !== 10) return false;
  const [day, month, year] = text.split(".").map(Number);
  const date = new Date(year, month - 1, day);

  const exists = date.getDate() === day && date.getMonth() === month - 1;
  return exists && year >= 1900 && date <= new Date();
}

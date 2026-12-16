// Fødselsdagen gemmes som tekst, "24.12.2000". En dato uden klokkeslæt
// kan så ikke rykke en dag, hvis telefonen skifter tidszone.

// Sætter punktummerne, mens der skrives: "24122000" → "24.12.2000".
export function formatBirthday(text) {
  const digits = text.replace(/\D/g, "");
  return [digits.slice(0, 2), digits.slice(2, 4), digits.slice(4, 8)]
    .filter(Boolean)
    .join(".");
}

// True, hvis teksten er en rigtig dato, som ikke ligger i fremtiden.
export function isValidBirthday(text) {
  if (text.length !== 10) return false;
  const [day, month, year] = text.split(".").map(Number);
  const date = new Date(year, month - 1, day);

  // JavaScript laver 31.02 om til en dag i marts, så vi tjekker, at dagen og måneden passer.
  const exists = date.getDate() === day && date.getMonth() === month - 1;
  return exists && year >= 1900 && date <= new Date();
}

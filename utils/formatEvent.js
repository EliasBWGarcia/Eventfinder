// Small helpers for showing an event's data as text.

// Turns `startsAt` (a Firestore date) into e.g. "Fri 18 Dec, 20:00".
export function formatEventTime(startsAt) {
  if (!startsAt) return "";
  const date = startsAt.toDate();

  const day = date.toLocaleDateString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
  const time = date.toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
  });

  return `${day}, ${time}`;
}

// Billetto's descriptions contain HTML like <p>, <h3>, <li> and <br>.
// Turns them into line breaks and bullets, so only readable text is shown.
export function toPlainText(text) {
  if (!text) return "";
  return text
    .replace(/<li[^>]*>/gi, "• ") // list item → bullet
    .replace(/<\/p>/gi, "\n\n") // end of paragraph → blank line
    .replace(/<br\s*\/?>|<\/(div|li|h[1-6])>/gi, "\n") // other blocks → new line
    .replace(/<[^>]+>/g, "") // remove all other tags
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&#(\d+);/g, (match, code) => String.fromCodePoint(code)) // e.g. &#128197; → 📅
    .replace(/([a-zæøå]{2}[.!?])(?=[A-ZÆØÅ])/g, "$1\n\n") // "vine.La Rocca" → new paragraph
    .replace(/\n{3,}/g, "\n\n") // max one blank line
    .trim();
}

// Små hjælpefunktioner til at vise et events data som tekst.

// Laver `startsAt` (en Firestore-dato) om til fx "fre. 18. dec. kl. 20.00".
export function formatEventTime(startsAt) {
  if (!startsAt) return "";
  const date = startsAt.toDate();

  const day = date.toLocaleDateString("da-DK", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
  const time = date.toLocaleTimeString("da-DK", {
    hour: "2-digit",
    minute: "2-digit",
  });

  return `${day} kl. ${time}`;
}

// Vi laver HTML om til ren tekst.
export function toPlainText(text) {
  if (!text) return "";
  return text
    .replace(/<\/p>/gi, "\n\n") // slut på afsnit → tom linje
    .replace(/<(br|\/div|\/li|\/h[1-6])[^>]*>/gi, "\n") // andre linjeskift
    .replace(/<[^>]+>/g, "") // fjern alle andre tags
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(code)) // fx &#128197; → 📅
    .replace(/\n\s*\n/g, "\n\n") // højst én tom linje i træk
    .trim();
}

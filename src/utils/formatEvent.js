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

export function toPlainText(text) {
  if (!text) return "";
  return text
    .replace(/<\/p>/gi, "\n\n")
    .replace(/<(br|\/div|\/li|\/h[1-6])[^>]*>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(code))
    .replace(/\n\s*\n/g, "\n\n")
    .trim();
}

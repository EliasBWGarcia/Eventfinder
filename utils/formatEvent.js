// Small helpers for showing an event's data as text.

// Turns `startsAt` (a Firestore date) into e.g. "fre. 18. dec. kl. 20.00".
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

// Billetto usually removes the HTML from descriptions before we get them. Headings, list items
// and paragraphs then lose their line breaks and get glued to the next word, e.g.
// "BestillingBestil". Each rule below finds one kind of glue and puts the line break or space
// back. If a description still has HTML, the first rules turn it into plain text.
export function toPlainText(text) {
  if (!text) return "";
  return (
    text
      .replace(/<li[^>]*>/gi, "• ") // list item → bullet
      .replace(/<\/p>/gi, "\n\n") // end of paragraph → blank line
      .replace(/<br\s*\/?>|<\/(div|li|h[1-6])>/gi, "\n") // other blocks → new line
      .replace(/<[^>]+>/g, "") // remove all other tags
      .replace(/&nbsp;/g, " ")
      .replace(/&amp;/g, "&")
      .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(code)) // e.g. &#128197; → 📅
      // "dessertvine.La Rocca", "nytårsmenu!Snack" → new line after the sentence
      .replace(/([a-zæøåéü]{2}[.!?])(?=[A-ZÆØÅ])/g, "$1\n")
      // "(1810-1856)Ten String", "cocktails)Kl.00.00" → new line after the bracket
      .replace(/\)(?=[A-ZÆØÅ])/g, ")\n")
      // "Kl. 21Koncert", "2026Time" → new line after the number
      .replace(/(\d)(?=[A-ZÆØÅ][a-zæøå])/g, "$1\n")
      // "toRaise", "påLygten" → short words are mid-sentence, so they only need a space
      .replace(
        /(^|[^a-zA-ZæøåÆØÅ\d])([a-zæøåéü]{2,3})(?=[A-ZÆØÅ][a-zæøå])/gm,
        "$1$2 ",
      )
      // "løgForret", "respekteresFor" → a longer word glued to a capitalized word is a new line
      .replace(
        /(^|[^a-zA-ZæøåÆØÅ\d])([a-zæøåéü]{4,})(?=[A-ZÆØÅ][a-zæøå])/gm,
        "$1$2\n",
      )
      // "BestillingBestil", "AfhentningAlle" → a long capitalized heading glued to the next word.
      // Short ones like "SpeedDating" and "MobilePay" are names, so they are left alone.
      .replace(/([A-ZÆØÅ][a-zæøå]{8,})(?=[A-ZÆØÅ][a-zæøå])/g, "$1\n")
      // "Snack:Kammusling", "canapeer,blinis" → space after colon and comma
      .replace(/([a-zæøå])([:,])(?=[a-zA-ZæøåÆØÅ])/g, "$1$2 ")
      // Tabs, non-breaking spaces and double spaces → one normal space
      .replace(/[^\S\n]+/g, " ")
      // No spaces at the start or end of a line
      .replace(/ *\n */g, "\n")
      // At most one empty line in a row
      .replace(/\n{3,}/g, "\n\n")
      .trim()
  );
}

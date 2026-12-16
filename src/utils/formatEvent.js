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

// Billetto fjerner som regel HTML fra beskrivelserne, før vi får dem. Overskrifter, listepunkter
// og afsnit mister så deres linjeskift og bliver klistret sammen med næste ord, fx
// "BestillingBestil". Hver regel nedenfor finder én slags sammenklistring og sætter linjeskiftet
// eller mellemrummet tilbage. Har en beskrivelse stadig HTML, laver de første regler den om til ren tekst.
export function toPlainText(text) {
  if (!text) return "";
  return (
    text
      .replace(/<li[^>]*>/gi, "• ") // listepunkt → punkttegn
      .replace(/<\/p>/gi, "\n\n") // slut på afsnit → tom linje
      .replace(/<br\s*\/?>|<\/(div|li|h[1-6])>/gi, "\n") // andre blokke → ny linje
      .replace(/<[^>]+>/g, "") // fjern alle andre tags
      .replace(/&nbsp;/g, " ")
      .replace(/&amp;/g, "&")
      .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(code)) // fx &#128197; → 📅
      // "dessertvine.La Rocca", "nytårsmenu!Snack" → ny linje efter sætningen
      .replace(/([a-zæøåéü]{2}[.!?])(?=[A-ZÆØÅ])/g, "$1\n")
      // "(1810-1856)Ten String", "cocktails)Kl.00.00" → ny linje efter parentesen
      .replace(/\)(?=[A-ZÆØÅ])/g, ")\n")
      // "Kl. 21Koncert", "2026Time" → ny linje efter tallet
      .replace(/(\d)(?=[A-ZÆØÅ][a-zæøå])/g, "$1\n")
      // "toRaise", "påLygten" → korte ord står midt i en sætning, så de skal kun have et mellemrum
      .replace(
        /(^|[^a-zA-ZæøåÆØÅ\d])([a-zæøåéü]{2,3})(?=[A-ZÆØÅ][a-zæøå])/gm,
        "$1$2 ",
      )
      // "løgForret", "respekteresFor" → et længere ord klistret til et ord med stort begyndelsesbogstav er en ny linje
      .replace(
        /(^|[^a-zA-ZæøåÆØÅ\d])([a-zæøåéü]{4,})(?=[A-ZÆØÅ][a-zæøå])/gm,
        "$1$2\n",
      )
      // "BestillingBestil", "AfhentningAlle" → en lang overskrift med stort begyndelsesbogstav klistret til næste ord.
      // Korte som "SpeedDating" og "MobilePay" er navne, så de får lov at være.
      .replace(/([A-ZÆØÅ][a-zæøå]{8,})(?=[A-ZÆØÅ][a-zæøå])/g, "$1\n")
      // "Snack:Kammusling", "canapeer,blinis" → mellemrum efter kolon og komma
      .replace(/([a-zæøå])([:,])(?=[a-zA-ZæøåÆØÅ])/g, "$1$2 ")
      // Tabulatorer, hårde mellemrum og dobbelte mellemrum → ét almindeligt mellemrum
      .replace(/[^\S\n]+/g, " ")
      // Ingen mellemrum i starten eller slutningen af en linje
      .replace(/ *\n */g, "\n")
      // Højst én tom linje i træk
      .replace(/\n{3,}/g, "\n\n")
      .trim()
  );
}

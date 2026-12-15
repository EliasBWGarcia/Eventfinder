// Taler med Billettos API. Bruges af syncEvents (K2).

const FIRST_PAGE = "https://billetto.dk/api/v3/public/events?limit=100";
const COPENHAGEN = "Byen København"; // Billettos underregion, dækker også Frederiksberg, Valby, Vanløse osv.
const DAYS_AHEAD = 30;

// Henter alle events fra Billetto. API'et returnerer 100 ad gangen,
// så vi følger next_url, indtil der ikke er flere sider.
export async function fetchAllEvents(keypair) {
  const events = [];
  let url = FIRST_PAGE;

  while (url) {
    const response = await fetch(url, {
      headers: { "Api-Keypair": keypair },
    });

    if (!response.ok) {
      throw new Error(`Billetto answered with status ${response.status}`);
    }

    const page = await response.json();
    events.push(...page.data);
    url = page.has_more ? page.next_url : null;
  }

  return events;
}

// True, hvis eventet er i København og starter mellem i dag og om 30 dage.
export function isRelevant(event) {
  const start = new Date(event.startdate);

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const lastDay = new Date(today);
  lastDay.setDate(today.getDate() + DAYS_AHEAD);

  const inCopenhagen = event.location?.subregion === COPENHAGEN;
  return inCopenhagen && start >= today && start <= lastDay;
}

// Tæller, hvor mange events hver Billetto-kategori har, og skriver det i loggen.
// Bruges i K14 til at beslutte appens kategorier.
export function logCategories(events) {
  const counts = {};

  for (const event of events) {
    const category = event.categorization?.category ?? "unknown";
    counts[category] = (counts[category] ?? 0) + 1;
  }

  console.log("Billetto categories in Copenhagen:", counts);
}

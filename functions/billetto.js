// Talks to Billetto's API. Used by syncEvents (K2).

const FIRST_PAGE = "https://billetto.dk/api/v3/public/events?limit=100";
const COPENHAGEN = "Byen København"; // Billetto's subregion, also covers Frederiksberg, Valby, Vanløse etc.
const DAYS_AHEAD = 30;

// Gets all events from Billetto. The API returns 100 at a time,
// so we keep following next_url until there are no more pages.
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

// True if the event is in Copenhagen and starts between today and 30 days from now.
export function isRelevant(event) {
  const start = new Date(event.startdate);

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const lastDay = new Date(today);
  lastDay.setDate(today.getDate() + DAYS_AHEAD);

  const inCopenhagen = event.location?.subregion === COPENHAGEN;
  return inCopenhagen && start >= today && start <= lastDay;
}

// Counts how many events each Billetto category has and writes it to the log.
// Used in K14 to decide the app's categories.
export function logCategories(events) {
  const counts = {};

  for (const event of events) {
    const category = event.categorization?.category ?? "unknown";
    counts[category] = (counts[category] ?? 0) + 1;
  }

  console.log("Billetto categories in Copenhagen:", counts);
}

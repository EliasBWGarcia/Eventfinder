const FIRST_PAGE = "https://billetto.dk/api/v3/public/events?limit=100";
const COPENHAGEN = "Byen København"; // Billettos underregion, dækker også Frederiksberg, Valby, Vanløse osv.
export const DAYS_AHEAD = 30;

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

export function isRelevant(event) {
  const start = new Date(event.startdate);

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const lastDay = new Date(today);
  lastDay.setDate(today.getDate() + DAYS_AHEAD);

  const inCopenhagen = event.location?.subregion === COPENHAGEN;
  return inCopenhagen && start >= today && start <= lastDay;
}

// Henter events fra vores Cloud Functions-endpoint.
// Screens og hooks kender ikke URL'en, de kalder bare fetchEvents().
const EVENTS_API_URL = process.env.EXPO_PUBLIC_EVENTS_API_URL;

export async function fetchEvents() {
  if (!EVENTS_API_URL) {
    throw new Error('EXPO_PUBLIC_EVENTS_API_URL mangler i .env');
  }

  const response = await fetch(EVENTS_API_URL);
  if (!response.ok) {
    throw new Error(`Kunne ikke hente events (status ${response.status})`);
  }

  const data = await response.json();
  return data.events;
}

import { setTimeout as wait } from "node:timers/promises";

import { DAYS_AHEAD } from "./billetto.js";

const EVENTS_URL = "https://bibliotek.kk.dk/api/v1/events";
const GEOAPIFY_URL = "https://api.geoapify.com/v1/geocode/search";

export async function fetchBibliotekEvents() {
  const response = await fetch(EVENTS_URL, {
    signal: AbortSignal.timeout(15000),
  });
  if (!response.ok) {
    throw new Error(`Bibliotek answered with status ${response.status}`);
  }

  const events = await response.json();
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const lastDay = new Date(today);
  lastDay.setDate(today.getDate() + DAYS_AHEAD);

  return events.filter((event) => {
    const start = new Date(event.date_time?.start);
    const id = event.uuid;
    if (typeof id !== "string" || !id || id.includes("/")) return false;
    if (typeof event.title !== "string") return false;
    if (!event.url?.startsWith("https://bibliotek.kk.dk/")) return false;

    return event.state === "Active" && start >= today && start <= lastDay;
  });
}

export async function getCoordinates(address, apiKey) {
  if (address?.locationType !== "physical") return null;
  if (!address.street || !address.zip_code) return null;

  // Etage (fx "Jemtelandsgade 3, st.") er ikke en del af gadeadressen.
  const street = address.street.split(",")[0].trim();
  const params = new URLSearchParams({
    text: `${street}, ${address.zip_code} ${address.city ?? ""}`,
    filter: "countrycode:dk",
    format: "json",
    limit: "1",
    apiKey,
  });

  // Hold løkken, der kører én ad gangen, under Geoapifys fem forespørgsler i sekundet.
  await wait(250);
  const response = await fetch(`${GEOAPIFY_URL}?${params}`, {
    signal: AbortSignal.timeout(5000),
  });
  if (!response.ok) {
    throw new Error(`Geoapify answered with status ${response.status}`);
  }

  const data = await response.json();
  const match = data.results[0];
  if (!match?.housenumber) return null;

  const foundStreet = `${match.street} ${match.housenumber}`;
  if (foundStreet.toLowerCase() !== street.toLowerCase()) return null;
  if (String(match.postcode) !== String(address.zip_code)) return null;
  if (!Number.isFinite(match.lat) || !Number.isFinite(match.lon)) return null;

  return { latitude: match.lat, longitude: match.lon };
}

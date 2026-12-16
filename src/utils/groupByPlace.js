// Samler events på samme sted, så kortet viser én markør pr. sted i stedet for
// flere oven på hinanden. Returnerer en liste af { key, latitude, longitude, events }.
export function groupByPlace(events) {
  const places = {};

  for (const event of events) {
    const { latitude, longitude } = event.location ?? {};
    // Events uden koordinater kan ikke vises på kortet.
    if (latitude == null || longitude == null) continue;

    // 4 decimaler er cirka 10 meter, så små forskelle i koordinaterne tæller som samme sted.
    const key = `${latitude.toFixed(4)},${longitude.toFixed(4)}`;
    if (!places[key]) {
      places[key] = { key, latitude, longitude, events: [] };
    }
    places[key].events.push(event);
  }

  // Det første event først, så man trækker sig frem i tiden.
  for (const place of Object.values(places)) {
    place.events.sort((a, b) => a.startsAt.toDate() - b.startsAt.toDate());
  }

  return Object.values(places);
}

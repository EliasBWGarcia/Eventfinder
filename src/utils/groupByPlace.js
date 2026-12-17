export function groupByPlace(events) {
  const places = {};

  for (const event of events) {
    const { latitude, longitude } = event.location ?? {};
    if (latitude == null || longitude == null) continue;

    const key = `${latitude.toFixed(4)},${longitude.toFixed(4)}`;
    if (!places[key]) {
      places[key] = { key, latitude, longitude, events: [] };
    }
    places[key].events.push(event);
  }

  for (const place of Object.values(places)) {
    place.events.sort((a, b) => a.startsAt.toDate() - b.startsAt.toDate());
  }

  return Object.values(places);
}

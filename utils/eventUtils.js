// Keeps events that contain the search text in their title or place name.
// Case is ignored.
export function searchEvents(events, query) {
  const search = query.trim().toLowerCase();

  return events.filter((event) => {
    const text = `${event.title} ${event.location?.name ?? ""}`.toLowerCase();
    return text.includes(search);
  });
}

// "600 m" below one kilometer, otherwise "1.8 km".
export function formatDistance(meters) {
  if (meters < 1000) return `${meters} m`;
  return `${Math.round(meters / 100) / 10} km`;
}

// "8 min walk · 600 m".
export function formatWalk({ minutes, meters }) {
  return `${minutes} min walk · ${formatDistance(meters)}`;
}

// "1 place" or "4 places".
export function formatPlaceCount(count) {
  return count === 1 ? "1 place" : `${count} places`;
}

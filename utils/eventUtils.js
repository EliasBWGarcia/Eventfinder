// "600 m" or "1.8 km".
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

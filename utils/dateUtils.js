// Small date helpers. Kept free of React so they are easy to test.

const WEEKDAY_LABELS = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

// Returns the 7 days (Monday to Sunday) of the week that `date` is in.
export function getWeekDays(date) {
  const monday = new Date(date);
  // getDay() is 0 for Sunday, so Sunday belongs to the week that started 6 days earlier.
  const daysSinceMonday = (monday.getDay() + 6) % 7;
  monday.setDate(monday.getDate() - daysSinceMonday);
  monday.setHours(0, 0, 0, 0);

  return Array.from({ length: 7 }, (_, i) => {
    const day = new Date(monday);
    day.setDate(monday.getDate() + i);
    return day;
  });
}

export function isSameDay(a, b) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

// Short weekday label such as "MON".
export function weekdayLabel(date) {
  return WEEKDAY_LABELS[date.getDay()];
}

// "12:00" from an ISO date string, in 24-hour time.
export function formatTime(isoString) {
  const date = new Date(isoString);
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  return `${hours}:${minutes}`;
}

export function minutesBetween(startIso, endIso) {
  return Math.round((new Date(endIso) - new Date(startIso)) / 60000);
}

// "45 min", "1 hr", "1.5 hrs".
export function formatDuration(minutes) {
  if (minutes < 60) return `${minutes} min`;
  const hours = Math.round((minutes / 60) * 10) / 10;
  return hours === 1 ? "1 hr" : `${hours} hrs`;
}

import { formatTime } from "./dateUtils";
import { formatDistance } from "./eventUtils";

// One line summing up a day plan, e.g. "3 stops  ·  12:00–16:00  ·  2.4 km on foot".
// Worked out from the stops, so it always matches what the plan contains.
export function summarizePlan(stops) {
  const first = stops[0].event;
  const last = stops[stops.length - 1].event;
  const meters = stops.reduce((sum, stop) => sum + (stop.walkToNext?.meters ?? 0), 0);

  const parts = [
    stops.length === 1 ? "1 stop" : `${stops.length} stops`,
    `${formatTime(first.startDate)}–${formatTime(last.endDate ?? last.startDate)}`,
  ];
  if (meters > 0) parts.push(`${formatDistance(meters)} on foot`);

  return parts.join("  ·  ");
}

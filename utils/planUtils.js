import { formatTime } from "./dateUtils";
import { formatDistance } from "./eventUtils";

// "3 stops  ·  12:00–16:00  ·  2.4 km on foot".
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

// Laver en periode fra PeriodFilter om til en start- og slutdato.
export function getPeriodRange(period) {
  const start = new Date();
  start.setHours(0, 0, 0, 0);

  if (period.tomorrow) {
    start.setDate(start.getDate() + 1);
  } else if (period.weekend) {
    // Søndag er 0, så dens weekend startede i går.
    const weekday = start.getDay();
    const daysUntilSaturday = weekday === 0 ? -1 : 6 - weekday;
    start.setDate(start.getDate() + daysUntilSaturday);
  }

  const end = new Date(start);
  end.setDate(start.getDate() + period.days);

  return { start, end };
}

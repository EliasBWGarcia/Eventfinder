const THREE_HOURS = 3 * 60 * 60 * 1000; // in milliseconds

// Turns one event from Billetto into the app's event format (see "Appens eventformat" in KANBAN.md).
// The app only reads these fields, so it never needs to know Billetto's format.
export function toEvent(billettoEvent) {
  const startsAt = new Date(billettoEvent.startdate);
  const location = billettoEvent.location ?? {};
  const coordinates = location.coordinates ?? {};

  return {
    id: billettoEvent.id,
    title: billettoEvent.title,
    description: billettoEvent.description ?? null,
    url: billettoEvent.url,
    imageUrl: billettoEvent.image_link ?? null,
    category: billettoEvent.categorization?.category ?? null,
    // Firestore saves a Date as a Firestore date (Timestamp).
    startsAt,
    // Events without an end time are counted as lasting 3 hours.
    endsAt: billettoEvent.enddate
      ? new Date(billettoEvent.enddate)
      : new Date(startsAt.getTime() + THREE_HOURS),
    location: {
      name: location.location_name ?? "",
      latitude: coordinates.latitude ?? null,
      longitude: coordinates.longitude ?? null,
    },
  };
}

// Turns one event from Billetto into the app's event format (see "Appens eventformat" in KANBAN.md).
// The app only reads these fields, so it never needs to know Billetto's format.
export function toEvent(billettoEvent) {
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
    startsAt: new Date(billettoEvent.startdate),
    location: {
      name: location.location_name ?? "",
      latitude: coordinates.latitude ?? null,
      longitude: coordinates.longitude ?? null,
    },
  };
}

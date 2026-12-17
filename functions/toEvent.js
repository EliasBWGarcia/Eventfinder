export const THREE_HOURS = 3 * 60 * 60 * 1000;

// Laver ét event fra Billetto om til appens eventformat (se "Appens eventformat" i docs/KANBAN.md).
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
    startsAt,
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

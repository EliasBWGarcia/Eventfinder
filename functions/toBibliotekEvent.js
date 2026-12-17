import { THREE_HOURS } from "./toEvent.js";

export function toBibliotekEvent(event, coordinates) {
  const startsAt = new Date(event.date_time.start);
  const end = new Date(event.date_time.end);

  return {
    id: `bibliotek_${event.uuid}`,
    title: event.title,
    description: event.description ?? null,
    url: event.url,
    imageUrl: event.image?.url ?? null,
    category: event.categories?.[0] ?? null,
    startsAt,
    endsAt: end > startsAt ? end : new Date(startsAt.getTime() + THREE_HOURS),
    location: {
      name: event.branches?.[0] ?? event.address?.street ?? "",
      latitude: coordinates?.latitude ?? null,
      longitude: coordinates?.longitude ?? null,
    },
  };
}

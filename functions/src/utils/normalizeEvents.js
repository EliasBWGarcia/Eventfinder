export function normalizeBillettoEvent(event) {
  const location = event.location;

  return {
    id: `billetto-${event.id}`,
    source: "billetto",
    title: event.title,
    description: event.description ?? "",
    category: event.categorization?.category ?? null,
    startDate: event.startdate,
    endDate: event.enddate ?? null,
    imageUrl: event.image_link ?? null,
    eventUrl: event.url ?? null,
    location: {
      name: location?.location_name ?? null,
      address: [
        location?.address_line,
        location?.postal_code,
        location?.city
      ].filter(Boolean).join(" "),
      latitude: location?.coordinates?.latitude ?? null,
      longitude: location?.coordinates?.longitude ?? null
    }
  };
}

export function normalizeBibliotekEvent(event) {
  const address = event.address;

  return {
    id: `bibliotek-${event.uuid}`,
    source: "bibliotek",
    title: event.title,
    description: event.description ?? "",
    category: "culture",
    startDate: event.date_time?.start ?? null,
    endDate: event.date_time?.end ?? null,
    imageUrl: event.image?.url ?? null,
    eventUrl: event.url ?? null,
    location: {
      name: event.organizer?.name ?? null,
      address: [
        address?.street,
        address?.zip_code,
        address?.city
      ].filter(Boolean).join(" "),
      latitude: null,
      longitude: null
    }
  };
}
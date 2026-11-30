// Omsætter events fra en kilde til appens fælles eventformat.
// Så behøver appen ikke vide, om et event kommer fra Billetto, Ticketmaster osv.
function normalizeEvent(raw, source) {
  return {
    id: `${source}-${raw.id}`,
    source,
    title: raw.title ?? '',
    description: raw.description ?? '',
    start: raw.start ?? null, // ISO 8601-tekst, fx "2026-12-05T20:00:00+01:00"
    end: raw.end ?? null,
    venue: raw.venue ?? '',
    address: raw.address ?? '',
    latitude: raw.latitude ?? null,
    longitude: raw.longitude ?? null,
    category: raw.category ?? 'andet', // musik, kultur, sport, familie eller andet
  };
}

function normalizeEvents(rawEvents, source) {
  return rawEvents.map((raw) => normalizeEvent(raw, source));
}

module.exports = { normalizeEvents };

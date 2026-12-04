import {
  normalizeBillettoEvent,
  normalizeBibliotekEvent
} from "./normalizeEvents.js";

const billettoEvent = {
  id: "2093217",
  title: "NANA JACOBI m. Band",
  startdate: "2027-02-06T19:00:00Z",
  enddate: "2027-02-06T22:00:00Z",
  categorization: {
    category: "music"
  },
  location: {
    location_name: "Studenterhuset",
    address_line: "Købmagergade 52",
    postal_code: "1150",
    city: "København",
    coordinates: {
      latitude: 55.6813,
      longitude: 12.5763
    }
  }
};

const bibliotekEvent = {
  uuid: "47f3179b-ccbf-4a13-87f0-620656600d44",
  title: "Ord der rejser",
  description: "Hyggelig højtlæsning for børn og familier",
  date_time: {
    start: "2026-10-14T14:00:00+02:00",
    end: "2026-10-14T16:00:00+02:00"
  },
  organizer: {
    name: "BIBLIOTEKET Rentemestervej"
  },
  address: {
    street: "Rentemestervej 76",
    zip_code: 2400,
    city: "København NV"
  }
};

console.log("Billetto:");
console.log(normalizeBillettoEvent(billettoEvent));

console.log("Bibliotek:");
console.log(normalizeBibliotekEvent(bibliotekEvent));
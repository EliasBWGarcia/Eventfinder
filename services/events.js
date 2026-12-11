// Gets the events shown on the map.
// For now it returns mock data in the same format as the "events" collection in Firestore.
// When Firestore has data, replace the body of getEvents with:
//
//   const snapshot = await getDocs(collection(db, "events"));
//   return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));

const MOCK_EVENTS = [
  {
    id: "2093217",
    title: "NANA JACOBI m. Band",
    description: null,
    url: "https://billetto.dk/e/nana-jacobi-m-band-billetter-2093217",
    imageUrl: null,
    category: "music",
    startsAt: new Date("2027-02-06T19:00:00Z"),
    location: { name: "Studenterhuset", latitude: 55.6813, longitude: 12.5763 },
  },
  {
    id: "2093218",
    title: "Indie aften",
    description: null,
    url: "https://billetto.dk",
    imageUrl: null,
    category: "music",
    startsAt: new Date("2027-02-07T20:00:00Z"),
    location: { name: "VEGA", latitude: 55.6681, longitude: 12.5444 },
  },
  {
    id: "2093219",
    title: "Elektronisk klubnat",
    description: null,
    url: "https://billetto.dk",
    imageUrl: null,
    category: "music",
    startsAt: new Date("2027-02-08T22:00:00Z"),
    location: { name: "Pumpehuset", latitude: 55.6772, longitude: 12.5653 },
  },
  {
    id: "2093220",
    title: "Stand-up comedy",
    description: null,
    url: "https://billetto.dk",
    imageUrl: null,
    category: "comedy",
    startsAt: new Date("2027-02-09T19:30:00Z"),
    location: { name: "Bremen Teater", latitude: 55.6788, longitude: 12.5617 },
  },
  {
    id: "2093221",
    title: "Koncert i Den Grå Hal",
    description: null,
    url: "https://billetto.dk",
    imageUrl: null,
    category: "music",
    startsAt: new Date("2027-02-10T20:00:00Z"),
    location: { name: "Den Grå Hal", latitude: 55.674, longitude: 12.5996 },
  },
  {
    // No coordinates, so it should not get a marker.
    id: "2093222",
    title: "Online foredrag",
    description: null,
    url: "https://billetto.dk",
    imageUrl: null,
    category: "education",
    startsAt: new Date("2027-02-11T17:00:00Z"),
    location: { name: "Online", latitude: null, longitude: null },
  },
];

export async function getEvents() {
  // Wait 1 second to act like a network request, so the loading state can be seen.
  await new Promise((resolve) => setTimeout(resolve, 1000));
  return MOCK_EVENTS;
}

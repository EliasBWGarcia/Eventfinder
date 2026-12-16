// Cloud Functions for EventFinder. Kører på Firebase, ikke i appen.
import { initializeApp } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";
import { onSchedule } from "firebase-functions/scheduler";
import { defineSecret } from "firebase-functions/params";

import { fetchAllEvents, isRelevant } from "./billetto.js";
import { toEvent } from "./toEvent.js";
import { fetchBibliotekEvents, getCoordinates } from "./bibliotek.js";
import { toBibliotekEvent } from "./toBibliotekEvent.js";

initializeApp();
const db = getFirestore();

const billettoKeypair = defineSecret("BILLETTO_API_KEYPAIR");
const geoapifyKey = defineSecret("GEOAPIFY_API_KEY");

export const syncEvents = onSchedule(
  {
    schedule: "0 6 * * *", // minut 0, time 6, hver dag
    timeZone: "Europe/Copenhagen",
    timeoutSeconds: 300,
    // Kør i Europa, tæt på brugerne, og aldrig i mere end én instans, så prisen holdes nede.
    region: "europe-west1",
    maxInstances: 1,
    secrets: [billettoKeypair, geoapifyKey],
  },
  async () => {
    // Giv begge kilder en chance for at køre, før en fejl meldes.
    let failed = false;

    try {
      const allEvents = await fetchAllEvents(billettoKeypair.value());
      const relevantEvents = allEvents.filter(isRelevant);
      for (const billettoEvent of relevantEvents) {
        const event = toEvent(billettoEvent);
        await db.collection("events").doc(event.id).set(event);
      }
    } catch (error) {
      console.error("Billetto sync failed:", error.message);
      failed = true;
    }

    try {
      const events = await fetchBibliotekEvents();
      const apiKey = geoapifyKey.value();

      for (const item of events) {
        // En fejl fra Geoapify må kun springe dette ene event over, ikke stoppe resten.
        let coordinates;
        try {
          coordinates = await getCoordinates(item.address, apiKey);
        } catch (error) {
          console.warn(`Skipped library event ${item.uuid}:`, error.message);
          continue;
        }
        const event = toBibliotekEvent(item, coordinates);
        await db.collection("events").doc(event.id).set(event);
      }
    } catch (error) {
      console.error("Library sync failed:", error.message);
      failed = true;
    }

    await deleteOldEvents();
    if (failed) throw new Error("Event sync incomplete.");
  },
);

async function deleteOldEvents() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const oldEvents = await db
    .collection("events")
    .where("startsAt", "<", today)
    .get();
  for (const doc of oldEvents.docs) {
    await doc.ref.delete();
  }
}

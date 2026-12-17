import { useEffect, useState } from "react";
import { View, Text, ActivityIndicator, StyleSheet } from "react-native";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import SearchBar from "../components/discover/SearchBar";
import EventMap from "../components/discover/EventMap";
import EventPopup from "../components/discover/EventPopup";
import CategoryChips from "../components/discover/CategoryChips";
import PeriodFilter, {
  defaultPeriod,
} from "../components/discover/PeriodFilter";
import { getEvents } from "../services/events";
import { getCategory } from "../constants/categories";
import { groupByPlace } from "../utils/groupByPlace";
import { getPeriodRange } from "../utils/period";
import {
  colors,
  fonts,
  fontSizes,
  spacing,
  radii,
  shadows,
} from "../constants/theme";

const TITLE = "Eventfinder";

// Kort-fanen.
export default function DiscoverScreen({
  navigation,
  selectedCategories,
  setSelectedCategories,
}) {
  const insets = useSafeAreaInsets();
  const [query, setQuery] = useState("");
  const [selectedPeriod, setSelectedPeriod] = useState(defaultPeriod);
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  // Nøglen på det sted, hvis pop op vises, eller null.
  const [selectedKey, setSelectedKey] = useState(null);

  // Hent events én gang, når Kort-fanen åbnes.
  useEffect(() => {
    async function loadEvents() {
      try {
        const result = await getEvents();
        setEvents(result);
      } catch (err) {
        console.warn("Could not get events:", err.message);
        setError(true);
      } finally {
        setLoading(false);
      }
    }

    loadEvents();
  }, []);

  function selectPeriod(period) {
    setSelectedPeriod(period);
    setSelectedKey(null);
  }

  const period = getPeriodRange(selectedPeriod);
  const search = query.trim().toLowerCase();

  const filteredEvents = events.filter((event) => {
    // Søgning: titlen skal indeholde det, der er skrevet. Store og små bogstaver ignoreres.
    // ?? "" så et event uden titel ikke får søgningen til at crashe.
    if (!(event.title ?? "").toLowerCase().includes(search)) return false;

    // Medtag events, der overlapper en del af perioden.
    if (!event.startsAt || !event.endsAt) return false;
    const startsAt = event.startsAt.toDate();
    const endsAt = event.endsAt.toDate();
    if (startsAt >= period.end || endsAt <= period.start) return false;

    // Kategorier: er ingen kategorier valgt, vises alle.
    if (selectedCategories.length === 0) return true;
    const category = getCategory(event.category);
    return selectedCategories.includes(category.id);
  });

  // Stedet findes ud fra nøglen, så pop op'en altid følger filtrene.
  const places = groupByPlace(filteredEvents);
  const selectedPlace = places.find((place) => place.key === selectedKey);

  return (
    <View style={styles.screen}>
      <StatusBar style="dark" />

      <View style={[styles.header, { paddingTop: insets.top + spacing.md }]}>
        <Text style={styles.title}>{TITLE}</Text>

        <View style={styles.section}>
          <SearchBar value={query} onChangeText={setQuery} />
        </View>

        <View style={styles.filters}>
          <PeriodFilter
            selectedPeriod={selectedPeriod}
            onSelectPeriod={selectPeriod}
          />
          <View style={styles.divider} />
          <View style={styles.categories}>
            <CategoryChips
              selectedCategories={selectedCategories}
              setSelectedCategories={setSelectedCategories}
            />
          </View>
        </View>
      </View>

      <View style={styles.mapArea}>
        <EventMap
          places={places}
          onSelectPlace={(place) => setSelectedKey(place.key)}
          onPressMap={() => setSelectedKey(null)}
        />

        {selectedPlace && (
          <EventPopup
            // En ny key starter forfra på det første event, når man vælger et andet sted.
            key={selectedPlace.key}
            events={selectedPlace.events}
            onClose={() => setSelectedKey(null)}
            // Kun id'et sendes med. Detaljesiden henter selv eventet.
            onOpen={(event) =>
              navigation.navigate("EventDetail", { eventId: event.id })
            }
          />
        )}

        {loading && (
          <View style={styles.message}>
            <ActivityIndicator color={colors.primary} />
          </View>
        )}

        {error && (
          <View style={styles.message}>
            <Text style={styles.messageText}>
              Kunne ikke hente events. Tjek din internetforbindelse.
            </Text>
          </View>
        )}

        {!loading && !error && filteredEvents.length === 0 && (
          <View style={styles.message}>
            <Text style={styles.messageText}>
              {events.length
                ? "Ingen events passer til dine filtre."
                : "Der er ingen events lige nu."}
            </Text>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    backgroundColor: colors.background,
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.md,
  },
  title: {
    fontFamily: fonts.semibold,
    fontSize: fontSizes.xl,
    color: colors.primary,
  },
  section: {
    marginTop: spacing.lg,
  },
  filters: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: spacing.lg,
    gap: spacing.sm,
  },
  divider: {
    width: 1,
    height: spacing.xxl,
    backgroundColor: colors.border,
  },
  categories: {
    flex: 1,
  },
  mapArea: {
    flex: 1,
  },
  // Lille boks øverst på kortet til indlæsning, ingen events og fejl.
  message: {
    position: "absolute",
    top: spacing.lg,
    alignSelf: "center",
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderRadius: radii.full,
    backgroundColor: colors.background,
    boxShadow: shadows.floating,
  },
  messageText: {
    fontFamily: fonts.medium,
    fontSize: fontSizes.body,
    color: colors.text,
  },
});

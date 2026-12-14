import { useEffect, useState } from "react";
import { View, Text, ActivityIndicator, StyleSheet } from "react-native";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import SearchBar from "../components/discover/SearchBar";
import EventMap from "../components/discover/EventMap";
import EventPopup from "../components/discover/EventPopup";
import { getEvents } from "../services/events";
import { getCategory } from "../constants/categories";
import {
  colors,
  fonts,
  fontSizes,
  spacing,
  radii,
  shadows,
} from "../constants/theme";

const CITY = "Copenhagen";

// Map tab.
export default function DiscoverScreen({ navigation, selectedCategories }) {
  const insets = useSafeAreaInsets();
  const [query, setQuery] = useState("");
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  // The event whose pop-up is shown, or null.
  const [selectedEvent, setSelectedEvent] = useState(null);

  // Get the events once when the Map tab opens.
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

  const filteredEvents = events.filter((event) => {
    if (selectedCategories.length === 0) return true;

    const category = getCategory(event.category);
    return selectedCategories.includes(category.id);
  });

  return (
    <View style={styles.screen}>
      <StatusBar style="dark" />

      <View style={[styles.header, { paddingTop: insets.top + spacing.md }]}>
        <Text style={styles.city}>{CITY}</Text>

        <View style={styles.section}>
          <SearchBar value={query} onChangeText={setQuery} />
        </View>
      </View>

      <View style={styles.mapArea}>
        <EventMap
          events={filteredEvents}
          onSelectEvent={setSelectedEvent}
          onPressMap={() => setSelectedEvent(null)}
        />

        {selectedEvent && (
          <EventPopup
            event={selectedEvent}
            onClose={() => setSelectedEvent(null)}
            // Only the id is sent. The detail page gets the event itself.
            onOpen={() =>
              navigation.navigate("EventDetail", { eventId: selectedEvent.id })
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
              Could not load events. Check your connection.
            </Text>
          </View>
        )}

        {!loading && !error && filteredEvents.length === 0 && (
          <View style={styles.message}>
            <Text style={styles.messageText}>
              {events.length
                ? "No events in your selected categories."
                : "No events right now."}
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
  city: {
    fontFamily: fonts.semibold,
    fontSize: fontSizes.xl,
    color: colors.primary,
  },
  section: {
    marginTop: spacing.lg,
  },
  mapArea: {
    flex: 1,
  },
  // Small box at the top of the map for loading, empty and error.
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

import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import LoginScreen from "./LoginScreen";
import { listenToAuth, logout } from "../services/authService";
import { listenToFavorites, removeFavorite } from "../services/favorites";
import SavedPlaceRow from "../components/favorites/SavedPlaceRow";
import EmptyState from "../components/favorites/EmptyState";
import SettingsSheet from "../components/settings/SettingsSheet";
import {
  colors,
  fonts,
  fontSizes,
  spacing,
  radii,
  iconSizes,
  sizes,
} from "../constants/theme";

// Gemte-fanen.
export default function FavoritesScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const [settingsVisible, setSettingsVisible] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = listenToAuth((currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  async function handleLogout() {
    setSettingsVisible(false);
    try {
      await logout();
    } catch {
      Alert.alert("Kunne ikke logge ud", "Prøv igen.");
    }
  }

  // Favoritens id er eventets id, så detaljesiden kan hente eventet.
  function handleOpenFavorite(eventId) {
    navigation.navigate("EventDetail", { eventId });
  }

  function handleOpenProfile() {
    setSettingsVisible(false);
    navigation.navigate("Profile");
  }

  const contentStyle = [
    styles.content,
    { paddingTop: insets.top + spacing.xl },
  ];

  const titleRow = (
    <View style={styles.titleRow}>
      <Text style={styles.title} accessibilityRole="header">
        Gemte
      </Text>
      <Pressable
        onPress={() => setSettingsVisible(true)}
        accessibilityRole="button"
        accessibilityLabel="Indstillinger"
        style={({ pressed }) => [
          styles.settingsButton,
          pressed && styles.pressed,
        ]}
      >
        <Ionicons
          name="settings-outline"
          size={iconSizes.xl}
          color={colors.primary}
        />
      </Pressable>
    </View>
  );

  return (
    <View style={styles.screen}>
      <StatusBar style="dark" />

      {/* Logget ind: favoritterne er en FlatList, som selv kan scrolle.
          En FlatList må ikke ligge inde i en ScrollView, så login har sin egen ScrollView. */}
      {user ? (
        <SavedEvents
          user={user}
          header={titleRow}
          contentStyle={contentStyle}
          onOpenFavorite={handleOpenFavorite}
        />
      ) : (
        <ScrollView
          contentContainerStyle={contentStyle}
          automaticallyAdjustKeyboardInsets
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {titleRow}
          {loading ? (
            <ActivityIndicator color={colors.primary} />
          ) : (
            <LoginScreen />
          )}
        </ScrollView>
      )}

      <SettingsSheet
        visible={settingsVisible}
        onClose={() => setSettingsVisible(false)}
        user={user}
        onLogout={handleLogout}
        onOpenProfile={handleOpenProfile}
      />
    </View>
  );
}

// header er overskriften med tandhjulet fra FavoritesScreen.
function SavedEvents({ user, header, contentStyle, onOpenFavorite }) {
  const [query, setQuery] = useState("");
  // null, indtil den første liste er hentet.
  const [favorites, setFavorites] = useState(null);

  // Lyt på favoritterne, så listen opdateres, så snart et event gemmes eller fjernes.
  // Lytteren stoppes igen, når skærmen lukker, eller brugeren logger ud (så forsvinder SavedEvents).
  useEffect(() => {
    const unsubscribe = listenToFavorites(user.uid, setFavorites);
    return unsubscribe;
  }, [user.uid]);

  // Søgning: titlen skal indeholde det, der er skrevet. Store og små bogstaver ignoreres.
  // En tom søgning viser alle favoritter.
  const search = query.trim().toLowerCase();
  const shownFavorites = (favorites ?? []).filter((favorite) =>
    favorite.title.toLowerCase().includes(search),
  );

  // Spørger først, fordi noten slettes sammen med favoritten.
  // Listen opdaterer sig selv bagefter, fordi vi lytter på favoritterne.
  function handleDelete(favorite) {
    Alert.alert("Fjern fra Gemte?", "En eventuel note bliver også slettet.", [
      { text: "Annuller", style: "cancel" },
      {
        text: "Fjern",
        style: "destructive",
        onPress: async () => {
          try {
            await removeFavorite(user.uid, favorite.id);
          } catch {
            Alert.alert("Kunne ikke fjerne eventet", "Prøv igen.");
          }
        },
      },
    ]);
  }

  function renderEmpty() {
    if (favorites === null) {
      return <ActivityIndicator color={colors.primary} />;
    }
    if (favorites.length === 0) {
      return <EmptyState title="Du har ikke gemt nogen events endnu." />;
    }
    return <EmptyState title="Ingen gemte events matcher din søgning." />;
  }

  return (
    <FlatList
      data={shownFavorites}
      keyExtractor={(favorite) => favorite.id}
      renderItem={({ item, index }) => (
        // Rækkerne sidder sammen i en hvid boks med runde hjørner øverst og nederst.
        <View
          style={[
            styles.listItem,
            index === 0 && styles.listItemFirst,
            index === shownFavorites.length - 1 && styles.listItemLast,
          ]}
        >
          <SavedPlaceRow
            place={item}
            onPress={() => onOpenFavorite(item.id)}
            onDelete={() => handleDelete(item)}
            showDivider={index > 0}
          />
        </View>
      )}
      ListHeaderComponent={
        <>
          {header}
          <View style={styles.search}>
            <Ionicons
              name="search-outline"
              size={iconSizes.md}
              color={colors.inkMuted}
            />
            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder="Søg i gemte events"
              placeholderTextColor={colors.inkMuted}
              returnKeyType="search"
              clearButtonMode="while-editing"
              style={styles.searchInput}
            />
          </View>

          <View style={styles.sectionRow}>
            <Text style={styles.sectionTitle}>Alle gemte</Text>
            <Text style={styles.sortLabel}>Senest gemt</Text>
          </View>
        </>
      }
      ListEmptyComponent={renderEmpty}
      contentContainerStyle={contentStyle}
      automaticallyAdjustKeyboardInsets
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    />
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.canvas,
  },
  content: {
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.xxxl,
  },
  titleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  title: {
    fontFamily: fonts.semibold,
    fontSize: fontSizes.largeTitle,
    color: colors.ink,
  },
  settingsButton: {
    width: sizes.touchTarget,
    height: sizes.touchTarget,
    alignItems: "center",
    justifyContent: "center",
  },
  pressed: {
    opacity: 0.7,
  },
  search: {
    marginTop: spacing.lg,
    height: sizes.searchHeight,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.fill,
    borderRadius: radii.s,
    paddingHorizontal: spacing.md,
  },
  searchInput: {
    flex: 1,
    height: "100%",
    marginLeft: spacing.sm,
    padding: 0,
    fontFamily: fonts.regular,
    fontSize: fontSizes.subhead,
    color: colors.ink,
  },
  sectionRow: {
    marginTop: spacing.xxl,
    marginBottom: spacing.md,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  sectionTitle: {
    fontFamily: fonts.semibold,
    fontSize: fontSizes.title3,
    color: colors.ink,
  },
  sortLabel: {
    fontFamily: fonts.medium,
    fontSize: fontSizes.body,
    color: colors.inkMuted,
  },
  listItem: {
    backgroundColor: colors.surface,
    overflow: "hidden",
  },
  listItemFirst: {
    borderTopLeftRadius: radii.xl,
    borderTopRightRadius: radii.xl,
  },
  listItemLast: {
    borderBottomLeftRadius: radii.xl,
    borderBottomRightRadius: radii.xl,
  },
});

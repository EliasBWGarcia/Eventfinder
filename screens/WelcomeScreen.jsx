import {
  View,
  ScrollView,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
} from "react-native";
import { Image as Icon } from "expo-image";
import { categories } from "../constants/categories";

// Farver fra Figma-designet
const WHITE_TEXT = "#FFFFF7";
const DARK_GREEN = "#213D34";

export default function WelcomeScreen({
  onNext,
  selectedCategories,
  setSelectedCategories,
}) {
  function toggleCategory(id) {
    if (selectedCategories.includes(id)) {
      setSelectedCategories(
        selectedCategories.filter((categoryId) => categoryId !== id),
      );
    } else {
      setSelectedCategories([...selectedCategories, id]);
    }
  }

  return (
    <View style={styles.background}>
      {/* Baggrundsbillede bag alt indhold */}
      <Image
        source={require("../assets/login-background.png")}
        style={styles.image}
        resizeMode="cover"
      />

      {/* Let mørkt lag oven på billedet */}
      <ScrollView style={styles.overlay} contentContainerStyle={styles.content}>
        {/* Toppen: app-navn */}
        <View>
          <Text style={styles.city}>COPENHAGEN</Text>
          <Text style={styles.title}>Event Finder</Text>
        </View>

        {/* Bunden: knapper */}
        <View>
          <Text style={styles.tagline}>What are you interested in?</Text>

          {categories.map((category) => {
            const selected = selectedCategories.includes(category.id);
            return (
              <TouchableOpacity
                key={category.id}
                accessibilityRole="checkbox"
                accessibilityState={{ checked: selected }}
                accessibilityLabel={category.label}
                style={[
                  styles.categoryButton,
                  selected && styles.selectedCategory,
                ]}
                onPress={() => toggleCategory(category.id)}
              >
                <View
                  style={[styles.iconBox, { backgroundColor: category.tint }]}
                >
                  <Icon source={category.listIcon} style={styles.icon} />
                </View>
                <Text style={styles.categoryText}>{category.label}</Text>
                {selected && <Text style={styles.checkmark}>✓</Text>}
              </TouchableOpacity>
            );
          })}

          <TouchableOpacity style={styles.button} onPress={onNext}>
            <Text style={styles.buttonText}>
              {selectedCategories.length ? "Explore map" : "Show all events"}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  image: {
    position: "absolute",
    width: "100%",
    height: "100%",
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(6, 26, 20, 0.34)",
  },
  content: {
    flexGrow: 1,
    gap: 40,
    paddingHorizontal: 24,
    paddingTop: 112,
    paddingBottom: 80,
    // Skubber toppen op og knapperne ned i bunden
    justifyContent: "space-between",
  },
  city: {
    color: WHITE_TEXT,
    fontSize: 12,
    fontWeight: "600",
    letterSpacing: 3,
    marginLeft: 4,
  },
  title: {
    color: WHITE_TEXT,
    fontSize: 46,
    fontWeight: "600",
    letterSpacing: -2,
    marginTop: 12,
    marginLeft: 4,
  },
  subtitle: {
    color: WHITE_TEXT,
    fontSize: 16,
    marginTop: 12,
    marginLeft: 4,
  },
  tagline: {
    color: WHITE_TEXT,
    fontSize: 14,
    fontWeight: "500",
    textAlign: "center",
    marginBottom: 12,
  },
  categoryButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: "rgba(6, 26, 20, 0.6)",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.5)",
    padding: 12,
    marginBottom: 10,
  },
  selectedCategory: {
    backgroundColor: DARK_GREEN,
    borderColor: WHITE_TEXT,
  },
  iconBox: {
    width: 32,
    height: 32,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  icon: {
    width: 22,
    height: 22,
  },
  checkmark: {
    color: WHITE_TEXT,
    fontSize: 20,
  },
  categoryText: {
    color: WHITE_TEXT,
    fontSize: 16,
    fontWeight: "600",
    marginRight: "auto",
  },
  button: {
    marginTop: 10,
    height: 54,
    backgroundColor: WHITE_TEXT,
    borderRadius: 27,
    justifyContent: "center",
    alignItems: "center",
  },
  buttonText: {
    color: DARK_GREEN,
    fontSize: 14,
    fontWeight: "600",
  },
});

import {
  View,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
} from "react-native";

// Farver fra Figma-designet
const WHITE_TEXT = "#FFFFF7";
const DARK_GREEN = "#213D34";

export default function WelcomeScreen({ onNext }) {
  return (
    <View style={styles.background}>
      {/* Baggrundsbillede bag alt indhold */}
      <Image
        source={require("../assets/login-background.png")}
        style={styles.image}
        resizeMode="cover"
      />

      {/* Let mørkt lag oven på billedet */}
      <View style={styles.overlay}>
        {/* Toppen: app-navn */}
        <View>
          <Text style={styles.city}>COPENHAGEN</Text>
          <Text style={styles.title}>Event Finder</Text>
          <Text style={styles.subtitle}>Find your kind of Copenhagen.</Text>
        </View>

        {/* Bunden: knapper */}
        <View>
          <Text style={styles.tagline}>Good days start here.</Text>

          <TouchableOpacity style={styles.button} onPress={onNext}>
            <Text style={styles.buttonText}>Get started</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={onNext}>
            <Text style={styles.loginText}>Already have an account? Log in</Text>
          </TouchableOpacity>
        </View>
      </View>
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
  button: {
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
  loginText: {
    color: WHITE_TEXT,
    fontSize: 13,
    fontWeight: "500",
    textAlign: "center",
    marginTop: 21,
  },
});

import { View, Text, StyleSheet } from "react-native";
import Slider from "@react-native-community/slider";

import { colors, fonts, fontSizes } from "../../constants/theme";

const LAST_HALF_HOUR = 23 * 60 + 30; // 23:30, in minutes after midnight

// Slider from 00:00 to 23:30 in half hours. `minutes` is the time in minutes after midnight.
// The map only shows events that are on at the chosen time.
export default function TimeSlider({ minutes, onChangeMinutes }) {
  const hours = String(Math.floor(minutes / 60)).padStart(2, "0");
  const label = `${hours}:${minutes % 60 === 0 ? "00" : "30"}`;

  return (
    <View>
      <Text style={styles.label}>I dag kl. {label}</Text>
      <Slider
        value={minutes}
        onValueChange={onChangeMinutes}
        minimumValue={0}
        maximumValue={LAST_HALF_HOUR}
        step={30}
        minimumTrackTintColor={colors.primary}
        maximumTrackTintColor={colors.border}
        thumbTintColor={colors.primary}
        accessibilityLabel={`I dag kl. ${label}`}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  label: {
    fontFamily: fonts.medium,
    fontSize: fontSizes.body,
    color: colors.text,
  },
});

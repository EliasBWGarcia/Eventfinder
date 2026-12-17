import { View, StyleSheet } from "react-native";
import { Image } from "expo-image";

import { radii, sizes } from "../../constants/theme";

// Det store billede øverst på detaljesiden.
// Events uden billede får i stedet kategoriens ikon på kategoriens farve.
// `category` er appens kategori fra getCategory().
export default function EventImage({ imageUrl, category }) {
  if (imageUrl) {
    return (
      <Image
        source={{ uri: imageUrl }}
        style={styles.image}
        contentFit="cover"
        transition={200}
      />
    );
  }

  return (
    <View
      style={[
        styles.image,
        styles.placeholder,
        { backgroundColor: category.tint },
      ]}
    >
      <Image source={category.listIcon} style={styles.placeholderIcon} />
    </View>
  );
}

const styles = StyleSheet.create({
  image: {
    width: "100%",
    aspectRatio: 16 / 9,
    borderRadius: radii.xl,
  },
  placeholder: {
    alignItems: "center",
    justifyContent: "center",
  },
  placeholderIcon: {
    width: sizes.categoryIcon,
    height: sizes.categoryIcon,
  },
});

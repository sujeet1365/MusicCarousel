import React from "react";
import { Animated, Image, StyleSheet, Text, View } from "react-native";

const ITEM_WIDTH = 220;
const ITEM_HEIGHT = 220;

export default function AlbumCard({ item, index, scrollX }) {
  const inputRange = [
    (index - 1) * ITEM_WIDTH,
    index * ITEM_WIDTH,
    (index + 1) * ITEM_WIDTH,
  ];

  const scale = scrollX.interpolate({
    inputRange,
    outputRange: [0.85, 1, 0.85],
    extrapolate: "clamp",
  });

  const opacity = scrollX.interpolate({
    inputRange,
    outputRange: [0.5, 1, 0.5],
    extrapolate: "clamp",
  });

  const rotateY = scrollX.interpolate({
    inputRange,
    outputRange: ["18deg", "0deg", "-18deg"],
    extrapolate: "clamp",
  });

  const translateY = scrollX.interpolate({
    inputRange,
    outputRange: [12, -6, 12],
    extrapolate: "clamp",
  });

  return (
    <View style={{ width: ITEM_WIDTH, alignItems: "center" }}>
      <Animated.View
        style={[
          styles.card,
          {
            opacity,
            transform: [
              { perspective: 800 },
              { translateY },
              { rotateY },
              { scale },
            ],
          },
        ]}
      >
        <Image source={{ uri: item.cover }} style={styles.cover} />
        <View style={styles.cardMeta}>
          <Text style={styles.title} numberOfLines={1}>
            {item.title}
          </Text>
          <Text style={styles.artist} numberOfLines={1}>
            {item.artist}
          </Text>
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: ITEM_WIDTH - 16,
    height: ITEM_HEIGHT + 56,
    borderRadius: 18,
    backgroundColor: "#121220",
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 8 },
    elevation: 6,
  },
  cover: {
    width: "100%",
    height: ITEM_HEIGHT,
  },
  cardMeta: {
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  title: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
  artist: {
    color: "#c6c6d0",
    fontSize: 13,
    marginTop: 2,
  },
});

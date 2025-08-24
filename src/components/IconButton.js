import React from "react";
import { Pressable, Text, StyleSheet } from "react-native";

export default function IconButton({ label, onPress, large }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.iconBtn,
        large && styles.iconBtnLarge,
        pressed && {
          opacity: 0.75,
          transform: [{ scale: large ? 0.98 : 0.97 }],
        },
      ]}
    >
      <Text style={[styles.iconText, large && styles.iconTextLarge]}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  iconBtn: {
    width: 54,
    height: 54,
    borderRadius: 999,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#1a1a28",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.06)",
  },
  iconBtnLarge: {
    width: 68,
    height: 68,
    backgroundColor: "#24243a",
  },
  iconText: { color: "#fff", fontSize: 22 },
  iconTextLarge: { fontSize: 26 },
});

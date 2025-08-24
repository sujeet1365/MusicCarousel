import React, { useState, useRef } from "react";
import { View, Text, StyleSheet, Animated } from "react-native";
import CheckBox from "@react-native-community/checkbox";
import ConfettiCannon from "react-native-confetti-cannon";
import Reanimated, {
  useSharedValue,
  withSpring,
  useAnimatedStyle,
} from "react-native-reanimated";

const AnimatedText = Animated.createAnimatedComponent(Text);

const TodoItem = ({ task }) => {
  const [completed, setCompleted] = useState(false);
  const [confettiVisible, setConfettiVisible] = useState(false);

  const scale = useSharedValue(1);
  const strikeWidth = useRef(new Animated.Value(0)).current;

  const handleToggle = (newValue) => {
    setCompleted(newValue);

    // Bounce effect
    scale.value = withSpring(newValue ? 1.12 : 1, { damping: 3, stiffness: 150 });
    setTimeout(() => {
      scale.value = withSpring(1);
    }, 200);

    // Strike-through animation
    Animated.timing(strikeWidth, {
      toValue: newValue ? 1 : 0,
      duration: 400,
      useNativeDriver: false,
    }).start();

    // Confetti burst
    if (newValue) {
      setConfettiVisible(true);
      setTimeout(() => setConfettiVisible(false), 1000);
    }
  };

  // Animated card style
  const animatedCardStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <Reanimated.View style={[styles.card, animatedCardStyle]}>
      <CheckBox
        value={completed}
        onValueChange={handleToggle}
        tintColors={{ true: "#4caf50", false: "#888" }}
      />

      <View style={{ flex: 1, marginLeft: 10 }}>
        <View>
          <AnimatedText
            style={[
              styles.text,
              { color: completed ? "#999" : "#000" },
            ]}
          >
            {task}
          </AnimatedText>

          <Animated.View
            style={[
              styles.strike,
              {
                width: strikeWidth.interpolate({
                  inputRange: [0, 1],
                  outputRange: ["0%", "100%"],
                }),
              },
            ]}
          />
        </View>
      </View>

      {confettiVisible && (
        <ConfettiCannon
          count={15}
          origin={{ x: 0, y: 0 }}
          fadeOut={true}
          autoStart={true}
          fallSpeed={2500}
          explosionSpeed={8000}
        />
      )}
    </Reanimated.View>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 12,
    marginVertical: 6,
    marginHorizontal: 16,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
    elevation: 4,
  },
  text: {
    fontSize: 16,
    fontWeight: "500",
  },
  strike: {
    height: 2,
    backgroundColor: "#999",
    position: "absolute",
    top: "50%",
    left: 0,
  },
});

export default function TodoScreen() {
  return (
    <View style={{ flex: 1, justifyContent: "center" }}>
      <TodoItem task="Finish the React Native animation demo" />
      <TodoItem task="Push code to GitHub" />
      <TodoItem task="Prepare for the next project" />
      <TodoItem task="Review pull requests" />
      <TodoItem task="Plan weekend activities" />
    </View>
  );
}

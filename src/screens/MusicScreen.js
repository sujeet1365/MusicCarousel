import React, { useRef, useState, useCallback } from "react";
import { Animated, StatusBar, Text, TouchableOpacity, View } from "react-native";
import { ALBUMS } from "../data/jsonData";
import styles, { ITEM_WIDTH, SIDE_SPACER } from "../styles/musicStyles";
import AlbumCard from "../components/AlbumCard";
import IconButton from "../components/IconButton";
import { useNavigation } from "@react-navigation/native";

export default function MusicScreen() {
  const scrollX = useRef(new Animated.Value(0)).current;
  const listRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showToDo, setShowToDo] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const navigation = useNavigation();

  const data = [{ id: "left-spacer" }, ...ALBUMS, { id: "right-spacer" }];

  const onViewableItemsChanged = useRef(({ viewableItems }) => {
    const mid = viewableItems.find(
      (vi) =>
        vi.index != null &&
        vi.index > 0 &&
        vi.index < data.length - 1 &&
        vi.isViewable
    );
    if (mid && typeof mid.index === "number") {
      setCurrentIndex(mid.index - 1);
    }
  }).current;

  const viewabilityConfig = useRef({
    itemVisiblePercentThreshold: 70,
    minimumViewTime: 50,
  }).current;

  const scrollTo = useCallback(
    (index) => {
      if (!listRef.current) return;
      const clamped = Math.max(0, Math.min(ALBUMS.length - 1, index));
      const offset = (clamped + 1) * ITEM_WIDTH;
      listRef.current.scrollToOffset({ offset, animated: true });
    },
    [listRef]
  );

  const onPrev = () => scrollTo(currentIndex - 1);
  const onNext = () => scrollTo(currentIndex + 1);
  const onPlayPause = () => setIsPlaying((p) => !p);

  const renderItem = ({ item, index }) => {
    if (item.id === "left-spacer" || item.id === "right-spacer") {
      return <View style={{ width: SIDE_SPACER }} />;
    }
    return (
      <AlbumCard item={item} index={index - 1} scrollX={scrollX} />
    );
  };

  const handleToDoClick = () => {
    navigation.navigate('ToDo');
  };

  return (
    <View style={styles.safe}>
      <StatusBar barStyle="light-content" />
      <View style={styles.container}>
        <TouchableOpacity onPress={handleToDoClick} style={styles.todoButton}>
            <Text style={styles.header}>{"Next"}</Text>
        </TouchableOpacity>

        <Animated.FlatList
          ref={listRef}
          horizontal
          bounces={false}
          showsHorizontalScrollIndicator={false}
          data={data}
          keyExtractor={(item, idx) => `${item.id}-${idx}`}
          renderItem={renderItem}
          snapToInterval={ITEM_WIDTH}
          decelerationRate="fast"
          contentContainerStyle={{ alignItems: "center" }}
          onScroll={Animated.event(
            [{ nativeEvent: { contentOffset: { x: scrollX } } }],
            { useNativeDriver: true }
          )}
          onViewableItemsChanged={onViewableItemsChanged}
          viewabilityConfig={viewabilityConfig}
          getItemLayout={(_, idx) => ({
            length: ITEM_WIDTH,
            offset: ITEM_WIDTH * idx,
            index: idx,
          })}
        />

        <View style={styles.controls}>
          <IconButton label="⏮️" onPress={onPrev} />
          <IconButton label={isPlaying ? "⏸️" : "▶️"} onPress={onPlayPause} large />
          <IconButton label="⏭️" onPress={onNext} />
        </View>

        <Text style={styles.description} numberOfLines={3}>
          {ALBUMS[currentIndex]?.description ||
            "Slow, dreamy indie rock with reverb vocals, retro keys, and phased guitars."}
        </Text>
      </View>
    </View>
  );
}

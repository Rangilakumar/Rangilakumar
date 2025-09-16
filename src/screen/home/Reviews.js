import React, { useRef, useState } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Dimensions,
  StatusBar,
} from "react-native";

const { width } = Dimensions.get("window");

const reviews = [
  {
    id: "1",
    name: "Layla Khan",
    time: "2 hours ago",
    text: "Perfect location and such a comfortable stay! The apartment was spotless, stylishly decorated, and had everything we needed. Loved waking up to the city views — will definitely be booking again next time we’re in Dubai.",
    image: require("../../res/img/female1.png"),
  },
  {
    id: "2",
    name: "Layla Khan",
    time: "2 days ago",
    text: "Really impressed with how smooth the check-in process was. The space felt like a home away from home — modern, clean, and so close to everything. Highly recommend for anyone visiting the city.",
    image: require("../../res/img/female.png"),
  },
  {
    id: "3",
    name: "Ralph Saade",
    time: "2 hours ago",
    text: "Perfect location and such a comfortable stay! The apartment was spotless, stylishly decorated, and had everything we needed. Loved waking up to the city views — will definitely be booking again next time we’re in Dubai.",
    image: require("../../res/img/male.png"),
  },
  {
    id: "4",
    name: "Layla Khan",
    time: "2 days ago",
    text: "From the moment we were picked up in the luxury SUV, everything felt five-star. The private desert tour was unlike anything we’ve experienced — champagne at sunset, gourmet dining under the stars, and a guide who knew all the hidden spots. Worth every dirham!",
    image: require("../../res/img/female1.png"),
  },
];

const Reviews = () => {
  const flatListRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const renderStars = () => (
    <View style={styles.starRow}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Image
          key={i}
          source={require("../../res/img/star1.png")}
          style={styles.starIcon}
        />
      ))}
    </View>
  );

  const renderReview = ({ item }) => (
    <View style={styles.reviewCard}>
      {/* Top Row → Avatar + Name/Time */}
      <View style={styles.topRow}>
        <View style={styles.avatarWrapper}>
          <Image source={item.image} style={styles.avatar} />
          <Image
            source={require("../../res/img/sixtharro.png")}
            style={styles.avatarOverlay}
          />
        </View>
        <View style={styles.rightContent}>
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.time}>{item.time}</Text>
        </View>
      </View>

      {/* Stars + Text */}
      <View style={styles.bottomContent}>
        {renderStars()}
        <Text style={styles.text}>{item.text}</Text>
      </View>
    </View>
  );

  const onScroll = (event) => {
    const index = Math.round(event.nativeEvent.contentOffset.x / width);
    setCurrentIndex(index);
  };

  const scrollLeft = () => {
    flatListRef.current.scrollToOffset({
      offset: Math.max(0, (currentIndex - 1) * width),
      animated: true,
    });
  };

  const scrollRight = () => {
    flatListRef.current.scrollToOffset({
      offset: Math.min((reviews.length - 1) * width, (currentIndex + 1) * width),
      animated: true,
    });
  };

  return (
    <View style={styles.container}>
      <StatusBar translucent backgroundColor="transparent" barStyle="dark-content" />

      {/* Header */}
      <View style={styles.headerRow}>
        <Image source={require("../../res/img/sixtharro.png")} style={styles.headerIcon} />
        <Text style={styles.title}>Tripadvisor Reviews</Text>
      </View>

      {/* Rating */}
      <View style={styles.ratingRow}>
        <Text style={styles.ratingNumber}>4.9</Text>
        {renderStars()}
        <Text style={styles.count}>(236)</Text>
      </View>

      {/* FlatList with fixed height */}
      <View style={{ height: 280 }}>
        <FlatList
          ref={flatListRef}
          data={reviews}
          keyExtractor={(item) => item.id}
          renderItem={renderReview}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onScroll={onScroll}
          scrollEventThrottle={16}
        />

        {/* Left Arrow */}
        {currentIndex > 0 && (
          <TouchableOpacity style={styles.leftArrow} onPress={scrollLeft}>
            <Image source={require("../../res/img/left.png")} style={styles.arrowImage} />
          </TouchableOpacity>
        )}

        {/* Right Arrow */}
        {currentIndex < reviews.length - 1 && (
          <TouchableOpacity style={styles.rightArrow} onPress={scrollRight}>
            <Image source={require("../../res/img/right.png")} style={styles.arrowImage} />
          </TouchableOpacity>
        )}
      </View>

      {/* Pagination */}
      <View style={styles.pagination}>
        {reviews.map((_, index) => (
          <View
            key={index}
            style={[styles.dot, currentIndex === index ? styles.activeDot : null]}
          />
        ))}
      </View>

      {/* Review Button */}
      <TouchableOpacity style={styles.reviewBtn}>
        <Text style={styles.reviewBtnText}>Write a Review</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", paddingBottom: 30 },

  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  headerIcon: { width: 90, height: 50, resizeMode: "contain", marginTop: 2 },
  title: { fontSize: 22, fontWeight: "800", color: "#000" },

  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    marginLeft: 16,
    marginBottom: 20,
  },
  ratingNumber: { fontSize: 20, fontWeight: "700", marginRight: 8 },
  starRow: { flexDirection: "row" },
  starIcon: {
    width: 18,
    height: 18,
    resizeMode: "contain",
    marginRight: 3,
  },
  count: { fontSize: 14, color: "gray", marginLeft: 8 },

  reviewCard: {
    width: width - 40,
    marginHorizontal: 20,
    borderRadius: 20,
    padding: 16,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#eee",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },

  topRow: { flexDirection: "row", alignItems: "center", marginBottom: 10 },

  avatarWrapper: { position: "relative", width: 50, height: 50, marginRight: 12 },
  avatar: { width: 50, height: 50, borderRadius: 25 },
  avatarOverlay: {
    position: "absolute",
    width: 18,
    height: 18,
    resizeMode: "contain",
    bottom: -2,
    right: -2,
  },

  rightContent: { flex: 1 },
  name: { fontSize: 16, fontWeight: "600", textAlign: "left" },
  time: { fontSize: 12, color: "gray", marginTop: 2, textAlign: "left" },

  bottomContent: { marginTop: 6, marginLeft: 16 },
  text: {
    fontSize: 14,
    color: "#333",
    lineHeight: 20,
    marginTop: 4,
    textAlign: "left",
  },

  leftArrow: { position: "absolute", left: 0, top: "40%", zIndex: 1 },
  rightArrow: { position: "absolute", right: 0, top: "40%", zIndex: 1 },
  arrowImage: { width: 40, height: 40, resizeMode: "contain" },

  pagination: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 16,
    marginBottom: 16,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#ccc",
    marginHorizontal: 4,
  },
  activeDot: { backgroundColor: "#141111ff" },

  reviewBtn: {
    paddingVertical: 11,
    paddingHorizontal: 20,
    borderRadius: 30,
    alignItems: "center",
    alignSelf: "center",
    borderWidth: 1,
    borderColor: "#eee",
  },
  reviewBtnText: {
    color: "#0bca8bff",
    fontSize: 16,
    fontWeight: "500",
  },
});

export default Reviews;

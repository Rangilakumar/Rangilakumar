import React, { useRef, useState } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Dimensions,
  ScrollView,
} from "react-native";

const { width } = Dimensions.get("window");

const properties = [
  {
    id: "1",
    name: "THE PALM",
    image: require("../../res/img/img1.png"),
    likes: 6,
    dislikes: 3,
  },
  {
    id: "2",
    name: "THE OASIS",
    image: require("../../res/img/img2.png"),
    likes: 10,
    dislikes: 2,
  },
  {
    id: "3",
    name: "THE ROYAL",
    image: require("../../res/img/img1.png"),
    likes: 15,
    dislikes: 5,
  },
];

const Exploreourhome = () => {
  const flatListRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    if (currentIndex < properties.length - 1) {
      const nextIndex = currentIndex + 1;
      setCurrentIndex(nextIndex);
      flatListRef.current.scrollToIndex({ index: nextIndex, animated: true });
    }
  };

  return (
    <ScrollView style={styles.container}>
      {/* Heading */}
      <Text style={styles.heading}>EXPLORE OUR HOMES</Text>

      {/* FlatList with right side arrow */}
      <View style={{ position: "relative" }}>
        <FlatList
          ref={flatListRef}
          data={properties}
          horizontal
          showsHorizontalScrollIndicator={false}
          snapToInterval={width * 0.8}
          decelerationRate="fast"
          contentContainerStyle={{ paddingHorizontal: 15 }}
          keyExtractor={(item) => item.id}
          onMomentumScrollEnd={(event) => {
            const newIndex = Math.round(
              event.nativeEvent.contentOffset.x / (width * 0.8)
            );
            setCurrentIndex(newIndex);
          }}
          renderItem={({ item }) => (
            <View style={styles.card}>
              {/* Image */}
              <Image source={item.image} style={styles.image} />

              {/* Title */}
              <Text style={styles.name}>{item.name}</Text>

              {/* Icons Row */}
              <View style={styles.iconRow}>
                <View style={styles.iconBox}>
                  <Image
                    source={require("../../res/img/like.png")}
                    style={styles.iconImage}
                  />
                  <Text style={styles.iconText}>{item.likes}</Text>
                </View>

                <View style={styles.iconBox}>
                  <Image
                    source={require("../../res/img/deslike.png")}
                    style={styles.iconImage}
                  />
                  <Text style={styles.iconText}>{item.dislikes}</Text>
                </View>
              </View>

              {/* Button */}
              <TouchableOpacity style={styles.availabilityBtn}>
                <Text style={styles.availabilityText}>SEE AVAILABILITY</Text>
              </TouchableOpacity>
            </View>
          )}
        />

        {/* Big Arrow (transparent background) */}
        <TouchableOpacity style={styles.screenArrow} onPress={handleNext}>
          <Image
            source={require("../../res/img/img3.png")}
            style={styles.arrowImage}
          />
        </TouchableOpacity>
      </View>

      {/* Bottom Button */}
      <TouchableOpacity style={styles.bottomBtn}>
        <Text style={styles.bottomBtnText}>VIEW ALL PROPERTIES</Text>
        <Image
          source={require("../../res/img/buttonarro.png")}
          style={styles.arrowIcon}
        />
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
    paddingVertical: 20,
    marginBottom:50
  },
  heading: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 70,
    color: "#222",
    marginTop: 30,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 15,
    marginRight: 15,
    padding: 15,
    width: width * 0.8,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  image: {
    width: "100%",
    height: 350,
    borderRadius: 12,
    marginBottom: 12,
  },
  name: {
    fontSize: 18,
    fontWeight: "600",
    textAlign: "center",
    marginBottom: 6,
  },
  iconRow: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 20,
    marginBottom: 12,
  },
  iconBox: {
    flexDirection: "row",
    alignItems: "center",
  },
  iconImage: {
    width: 20,
    height: 20,
    resizeMode: "contain",
    marginRight: 5,
  },
  iconText: {
    fontSize: 14,
    color: "#000",
  },
  availabilityBtn: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ddd",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 25,
    alignSelf: "center",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  availabilityText: {
    fontSize: 14,
    fontWeight: "500",
    color: "#000",
  },
  screenArrow: {
    position: "absolute",
    right: 10,
    top: "45%",
  },
  arrowImage: {
    width: 55,
    height: 55,
    resizeMode: "contain",
  },
  bottomBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 40,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ddd",
    paddingVertical: 15,
    paddingHorizontal: 25,
    borderRadius: 30,
    alignSelf: "center",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  bottomBtnText: {
    color: "#0E0606",
    fontSize: 14,
    fontWeight: "600",
    marginRight: 8,
  },
  arrowIcon: {
    width: 20,
    height: 25,
    resizeMode: "contain",
  },
});

export default Exploreourhome;

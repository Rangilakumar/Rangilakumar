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
    name: "HELICOPTER TOUR",
    image: require("../../res/img/helicopter.png"),
  },
  {
    id: "2",
    name: "SHIP TOUR",
    image: require("../../res/img/ship.png"),
  },
];

const Discover = () => {
  const flatListRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleScroll = (event) => {
    const index = Math.round(
      event.nativeEvent.contentOffset.x / (width * 0.8)
    );
    setCurrentIndex(index);
  };

  const handleNext = () => {
    if (flatListRef.current && currentIndex < properties.length - 1) {
      flatListRef.current.scrollToIndex({
        index: currentIndex + 1,
        animated: true,
      });
    }
  };

  return (
    <ScrollView style={styles.container}>
      {/* Heading */}
      <View style={styles.headingWrapper}>
        <Text style={styles.heading}>DISCOVER DUBAI</Text>
        <Text style={styles.heading}>WITH SAM’Z TOURS</Text>
      </View>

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
          onScroll={handleScroll}
          renderItem={({ item }) => (
            <View style={styles.card}>
              {/* Image */}
              <Image source={item.image} style={styles.image} />

              {/* Title */}
              <Text style={styles.name}>{item.name}</Text>

              {/* Button */}
              <TouchableOpacity style={styles.availabilityBtn}>
                <Text style={styles.availabilityText}>BOOK NOW</Text>
              </TouchableOpacity>
            </View>
          )}
        />

        {/* Touchable Arrow */}
        {currentIndex < properties.length - 1 && (
          <TouchableOpacity style={styles.screenArrow} onPress={handleNext}>
            <Image
              source={require("../../res/img/img3.png")}
              style={styles.arrowImage}
            />
          </TouchableOpacity>
        )}
      </View>

      {/* Bottom Button */}
      <TouchableOpacity style={styles.bottomBtn}>
        <Text style={styles.bottomBtnText}>VIEW ALL TOURS</Text>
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
  },
  headingWrapper: {
    alignItems: "center",
    marginBottom: 50,
    marginTop: 30,
    marginBottom:20
  },
  heading: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    color: "#222",
  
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
    marginBottom:40
    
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

export default Discover;

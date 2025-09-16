import React from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  FlatList,
  Dimensions,
  ScrollView,
  TouchableOpacity,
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
    name: "OLD DUBAI",
    image: require("../../res/img/old.png"),
  },
  {
    id: "3",
    name: "DUBAI YACHT TOUR",
    image: require("../../res/img/dubai.png"),
  },
  {
    id: "4",
    name: "FUJAIRAH",
    image: require("../../res/img/dubai1.png"),
  },
  {
    id: "5",
    name: "GRAND MOSQUE",
    image: require("../../res/img/dubai2.png"),
  },
];

const Helicoptertour = () => {
  return (
    <ScrollView style={styles.container}>
      {/* FlatList Vertical */}
      <FlatList
        data={properties}
        keyExtractor={(item) => item.id}
        scrollEnabled={false} // kyunki already ScrollView hai
        renderItem={({ item }) => (
          <View style={styles.card}>
            {/* Image */}
            <Image source={item.image} style={styles.image} />

            {/* Title */}
            <Text style={styles.name}>{item.name}</Text>

            {/* Book Now Button */}
            <TouchableOpacity style={styles.button}>
              <Text style={styles.buttonText}>BOOK NOW</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
    paddingVertical: 15,
  },
  card: {
    backgroundColor: "#fff", // sirf white background
    marginBottom: 15,
    marginHorizontal: 25,
    padding: 10,
    alignItems: "center",

    // Shadow bahut halka
    shadowColor: "#000",
    shadowOpacity: 0.05, // halka shadow
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 1 },
    elevation: 1, // Android me bhi halka
  borderRadius:20
  },
  image: {
    width: "100%",
    height: 200,
    marginBottom: 10,
    borderRadius: 8,
  },
  name: {
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
    marginBottom: 8,
  },
  button: {
    backgroundColor: "#fff",
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 25,
    marginTop: 6,
  },
  buttonText: {
    color: "hsla(0, 20%, 4%, 1.00)",
    fontSize: 13,
    fontWeight: "bold",
  },
});

export default Helicoptertour;

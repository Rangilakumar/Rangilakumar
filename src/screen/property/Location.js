import React from "react";
import { View, Text, Image, StyleSheet, ScrollView, Dimensions } from "react-native";

const { width } = Dimensions.get("window");

const Location = () => {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Location Title */}
      <Text style={styles.title}>Location</Text>

      {/* Subtitle Text */}
      <Text style={styles.subtitle}>
        Precise location provided after {"\n"}booking.
      </Text>

      {/* Map Image */}
      <Image
        source={require("../../res/img/map.png")} // apna map image yaha dalna
        style={styles.mapImage}
        resizeMode="cover"
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 12, // kam padding
    paddingVertical: 8,
    alignItems: "center",
    marginBottom:50
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 4, // gap kam
    color: "#333",
    alignSelf: "flex-start",
  },
  subtitle: {
    fontSize: 15,
    color: "#666",
    marginBottom: 8, // gap kam
    alignSelf: "flex-start",
  },
  mapImage: {
    width: width - 24,
    height: 350, // thoda chhota ki map screen me clear dikhe
    borderRadius: 8,
    marginTop: 8, // kam gap
  },
});

export default Location;

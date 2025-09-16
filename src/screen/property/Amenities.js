import React from "react";
import { View, Text, StyleSheet, Image, ScrollView } from "react-native";

const amenities = [
  { name: "Air conditioning", available: true },
  { name: "Dishwasher", available: false },
  { name: "Garden", available: true },
  { name: "Hair dryer", available: true },
  { name: "Heating", available: true },
  { name: "Workspace", available: false },
  { name: "Parking", available: true },
  { name: "Private pool", available: true },
  { name: "Shared pool", available: false },
  { name: "Balcony", available: true },
  { name: "Washing machine", available: true },
  { name: "WiFi", available: true },
  { name: "Gym", available: false },
  { name: "Sauna", available: false },
  { name: "Steam room", available: false },
];

const Amenities = () => {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.heading}>Amenities</Text>

      {amenities.map((item, index) => (
        <View key={index} style={styles.item}>
          <Image
            source={
              item.available
                ? require("../../res/img/tick.png") // ✅ tick image
                : require("../../res/img/cross.png") // ❌ cross image
            }
            style={styles.icon}
          />
          <Text style={styles.text}>{item.name}</Text>
        </View>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 15,
    backgroundColor: "#fff",
    marginBottom:30
  },
  heading: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 15,
    marginTop:10
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
    marginTop:10
  },
  icon: {
    width: 20,
    height: 20,
    marginRight: 10,
    resizeMode: "contain",
  },
  text: {
    fontSize: 16,
    color: "#333",
  },
});

export default Amenities;

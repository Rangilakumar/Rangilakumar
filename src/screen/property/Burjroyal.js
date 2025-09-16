import React from "react";
import { View, Text, StyleSheet, Image } from "react-native";
import Fourth from "./Booknow";

const Burjroyal = () => {
  return (
    <View style={styles.container}>
      {/* Heading */}
      <Text style={styles.heading}>BURJ ROYALE WITH {"\n"}BURJ KHALIFA VIEWS</Text>

      {/* Title */}
      <Text style={styles.title}>Apartment of 190m² with{"\n"} luxury amenities</Text>

      {/* Rating */}
      <View style={styles.row}>
        <Image
          source={require("../../res/img/fourth.png")}
          style={styles.iconSmall}
        />
        <Image
          source={require("../../res/img/star1.png")}
          style={styles.iconSmall}
        />
        
        <Text style={styles.rating}> 5.0 (8 reviews)</Text>
      </View>

      {/* Sleeps */}
      <View style={styles.row}>
        <Image
          source={require("../../res/img/sleep.png")}
          style={styles.iconSmall}
        />
        <Text style={styles.text}>Sleeps 2 guests</Text>
      </View>

      {/* Bathroom */}
      <View style={styles.row}>
        <Image
          source={require("../../res/img/bathroom.png")}
          style={styles.iconSmall}
        />
        <Text style={styles.text}>1 bathroom, toilet and shower</Text>
      </View>

      {/* Toiletries */}
      <View style={styles.row}>
        <Image
          source={require("../../res/img/toilet.png")}
          style={styles.iconSmall}
        />
        <Text style={styles.text}>Toiletries, towels and{"\n"} bedsheets provided</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 15,
    backgroundColor: "#fff",
    borderRadius: 10,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 5,

  },
  heading: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 5,
    marginTop:10
  },
  title: {
    fontSize: 16,
    color: "#000",
    marginBottom: 10,
    marginTop:20,
    fontWeight:"bold"

  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 40,

  },
  iconSmall: {
    width: 20,
    height: 20,
    marginRight: 8,
  },
  rating: {
    fontSize: 14,
    fontWeight: "600",
  },
  text: {
    fontSize: 16,
    color: "#555",
  },
});

export default Burjroyal;

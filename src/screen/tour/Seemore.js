import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  Dimensions,
  ScrollView,
} from "react-native";

const { width } = Dimensions.get("window");

const Seemore = () => {
  const [guests, setGuests] = useState("1");
  const [date, setDate] = useState("");

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerText}>SAM'Z</Text>
        <Image
          source={require("../../res/img/blackequall.png")}
          style={styles.headerIcon}
        />
      </View>

      {/* Main Card */}
      <View style={styles.card}>
        {/* Main Image */}
        <View>
          <Image
            source={require("../../res/img/disert.png")}
            style={styles.mainImage}
          />

          {/* See More Button with Icon */}
          <TouchableOpacity style={styles.seeMoreBtn}>
            <Image
              source={require("../../res/img/plus.png")} // 👈 apna plus image yaha lagao
              style={styles.plusIcon}
            />
            <Text style={styles.seeMoreText}>SEE MORE</Text>
          </TouchableOpacity>
        </View>

        {/* Thumbnails Row */}
        <View style={styles.thumbnailRow}>
          <Image source={require("../../res/img/thumb1.png")} style={styles.thumbnail} />
          <Image source={require("../../res/img/thumb2.png")} style={styles.thumbnail} />
          <Image source={require("../../res/img/thumb3.png")} style={styles.thumbnail} />
        </View>

        {/* Inner Box */}
        <View style={styles.innerBox}>
          {/* Price */}
          <Text style={styles.price}>AED 8050</Text>

          {/* Select Date */}
          <View style={styles.inputContainer}>
            <Image source={require("../../res/img/checkin.png")} style={styles.icon} />
            <TextInput
              style={styles.input}
              placeholder="Select date"
              value={date}
              onChangeText={setDate}
              placeholderTextColor="#888"
            />
          </View>

          {/* Guests */}
          <View style={styles.inputContainer}>
            <Image source={require("../../res/img/guest.png")} style={styles.icon} />
            <TextInput
              style={styles.input}
              placeholder="1 Guests"
              value={guests} // 👈 ab input show karega
              onChangeText={setGuests}
              keyboardType="numeric"
              placeholderTextColor="#888"
            />
          </View>

          {/* Book Now Button */}
          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>BOOK NOW</Text>
            <Image
              source={require("../../res/img/buttonarro.png")}
              style={styles.buttonArrow}
            />
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 20,
    marginLeft: 90,
    marginTop: 40,
  },
  headerText: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#000",
  },
  headerIcon: {
    width: 25,
    height: 25,
    resizeMode: "contain",
    marginLeft: 90,
  },
  card: {
    backgroundColor: "#ffffffff",
    borderRadius: 20,
    marginHorizontal: 15,
    padding: 15,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 5,
  },
  mainImage: {
    width: "100%",
    height: 220,
    borderRadius: 15,
  },
  seeMoreBtn: {
    position: "absolute",
    bottom: 10,
    right: 10,
    backgroundColor: "#fff",
    borderRadius: 20,
    paddingVertical: 6,
    paddingHorizontal: 12,
    flexDirection: "row", // 👈 icon + text ek line me
    alignItems: "center",
    elevation: 3,
  },
  plusIcon: {
    width: 14,
    height: 14,
    resizeMode: "contain",
    marginRight: 6,
  },
  seeMoreText: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#000",
  },
  thumbnailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 12,
  },
  thumbnail: {
    width: (width - 80) / 3,
    height: 80,
    borderRadius: 8,
  },
  innerBox: {
    backgroundColor: "#ffffffcc",
    borderRadius: 20,
    padding: 15,
    marginTop: 15,
    elevation: 3,
  },
  price: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#000",
    alignSelf: "center",
    marginBottom: 15,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 12,
    paddingVertical: 8,
    paddingHorizontal: 12,
    marginVertical: 8,
    backgroundColor: "#fff",
  },
  icon: {
    width: 22,
    height: 22,
    resizeMode: "contain",
    marginRight: 12,
    tintColor: "#555",
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: "#000",
  },
  button: {
    flexDirection: "row",
    backgroundColor: "#fff",
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 20,
    alignSelf: "center",
    width: width * 0.4,
  },
  buttonText: {
    flex: 1,
    textAlign: "center",
    color: "rgba(12, 10, 10, 1)",
    fontSize: 15,
    fontWeight: "bold",
  },
  buttonArrow: {
    width: 18,
    height: 18,
    resizeMode: "contain",
    marginLeft: 6,
  },
});

export default Seemore;

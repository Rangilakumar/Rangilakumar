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
import { useNavigation } from "@react-navigation/native"; 

const { width } = Dimensions.get("window");

const Booknow = () => {
  const [guests, setGuests] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
 const navigation = useNavigation()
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
            source={require("../../res/img/rectangle1.png")}
            style={styles.mainImage}
          />
          <TouchableOpacity style={styles.seeMoreBtn}>
            <Image
              source={require("../../res/img/plus.png")}
              style={styles.seeMoreIcon}
            />
            <Text style={styles.seeMoreText}>SEE MORE</Text>
          </TouchableOpacity>
        </View>

        {/* Thumbnails */}
        <View style={styles.thumbnailRow}>
          <Image
            source={require("../../res/img/rectangle2.png")}
            style={styles.thumbnail}
          />
          <Image
            source={require("../../res/img/rectangle3.png")}
            style={styles.thumbnail}
          />
          <Image
            source={require("../../res/img/rectangle4.png")}
            style={styles.thumbnail}
          />
        </View>

        {/* Inner Box */}
        <View style={styles.innerBox}>
          <Text style={styles.price}>AED 8050</Text>

          {/* Check-in / Check-out */}
          <View style={styles.inputContainer}>
            <Image source={require("../../res/img/checkin.png")} style={styles.icon} />

            <TextInput
              style={styles.smallInput}
              placeholder="Check-in"
              value={checkIn}
              onChangeText={setCheckIn}
            />

            <Image source={require("../../res/img/teer.png")} style={styles.arrowIcon} />

            <TextInput
              style={styles.smallInput}
              placeholder="Check-out"
              value={checkOut}
              onChangeText={setCheckOut}
            />
          </View>

          {/* Guests */}
          <View style={[styles.inputContainer, { justifyContent: "center" }]}>
            <View style={styles.guestWrap}>
              <Image source={require("../../res/img/guest.png")} style={styles.icon} />
              <TextInput
                style={styles.guestInput}
                placeholder="1 Guest"
                onChangeText={setGuests}
                keyboardType="numeric"
            
              />
            </View>
          </View>

          {/* Book Now */}
          <TouchableOpacity style={styles.button}onPress={()=> navigation.navigate("tours")}>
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
  container: { flex: 1, backgroundColor: "#F5F5F5" },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 20,
    marginLeft: 90,
    marginTop: 40,
  },
  headerText: { fontSize: 24, fontWeight: "bold", color: "#000" },
  headerIcon: {
    width: 25,
    height: 25,
    resizeMode: "contain",
    marginLeft: 90,
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 20,
    marginHorizontal: 15,
    padding: 15,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 5,
  },

  mainImage: { width: "100%", height: 220, borderRadius: 15 },

  seeMoreBtn: {
    position: "absolute",
    bottom: 10,
    right: 10,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 20,
    paddingVertical: 6,
    paddingHorizontal: 12,
    elevation: 3,
  },
  seeMoreIcon: {
    width: 14,
    height: 14,
    resizeMode: "contain",
    marginRight: 5,
  },
  seeMoreText: { fontSize: 12, fontWeight: "bold", color: "#000" },

  thumbnailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 12,
  },
  thumbnail: { width: (width - 80) / 3, height: 80, borderRadius: 8 },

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
    borderWidth:0.8,
    borderColor: "#ddd",
    borderRadius: 12,
    paddingVertical: 6,
    paddingHorizontal:10,
    marginVertical: 6,
    backgroundColor: "#fff",

  },
  icon: {
    width: 18,
    height: 18,
    resizeMode: "contain",
    marginRight: 8,
    tintColor: "#555",
  },

  smallInput: {
    width: 90, // ✅ chhota box
    fontSize: 14,
    color: "#000",
    paddingVertical: 5,
    textAlign: "center", // ✅ text center me
    marginHorizontal: 3,
  },

  arrowIcon: {
    width: 20,
    height: 20,
    resizeMode: "contain",
    marginHorizontal: 4,
    tintColor: "#555",
  },

  guestWrap: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  guestInput: {
    fontSize: 15,
    color: "#000",
    textAlign: "center",
    minWidth: 70,
  },

  button: {
    flexDirection: "row",
    backgroundColor: "hsla(0, 43%, 99%, 1.00)",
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

export default Booknow;

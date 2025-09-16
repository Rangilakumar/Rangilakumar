import { useNavigation } from "@react-navigation/native";
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ImageBackground,
  Image,
  Dimensions,
} from "react-native";

const { width, height } = Dimensions.get("window");

const Booknexttrip = () => {
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const navigation = useNavigation()

  return (
    <ImageBackground
      source={require("../../res/img/burjkhalifa.png")}
      style={styles.background}
    >
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.logo}>SAM’Z</Text>
        
        <Image source={require("../../res/img/equall.png")} style={styles.equalIcon} />
      
      </View>

      {/* Title */}
      <View style={styles.titleContainer}>
        <Text style={styles.title}>BOOK YOUR NEXT{"\n"}TRIP WITH SAM’Z</Text>
      </View>

      {/* Search Box */}
      <View style={styles.searchBox}>
        {/* Destination Input */}
        <View style={styles.inputContainer}>
          <Image
            source={require("../../res/img/location.png")}
            style={styles.icon}
          />
          <TextInput
            style={[styles.input, { flex: 1 }]}
            placeholder="Find a destination..."
            placeholderTextColor="rgba(238, 233, 233, 1)"
          />
          {/* Right side icon */}
         <TouchableOpacity onPress={() => alert("Down arrow pressed!")}>
          <Image
            source={require("../../res/img/downarro.png")} // 👈 apna icon lagaiye
            style={styles.rightIcon}
          />
          </TouchableOpacity>
        </View>
        <View style={styles.divider}/>

        {/* Check-in & Check-out in one row */}
        <View style={styles.inputContainer}>
          <Image
            source={require("../../res/img/checkin.png")}
            style={styles.icon}
          />

          {/* Check-in */}
          <TextInput
            style={[styles.input, { flex: 0.3 }]}
            placeholder="Check-in"
            value={checkIn}
            onChangeText={setCheckIn}
            placeholderTextColor="#eee"
          />

          {/* Arrow between inputs */}
          <Image
            source={require("../../res/img/teer.png")} // 👈 apna arrow icon
            style={styles.arrowBetween}
          />

          {/* Check-out */}
          <TextInput
            style={[styles.input, { flex: 0.4 }]}
            placeholder="Check-out"
            value={checkOut}
            onChangeText={setCheckOut}
            placeholderTextColor="#eee"
          />
        </View>

        {/* Button */}
        <TouchableOpacity style={styles.button} onPress={()=> navigation.navigate("about")} >
          <Text style={styles.buttonText}>FIND A PROPERTY</Text>
          <Image
            source={require("../../res/img/buttonarro.png")}
            style={styles.arrowIcon}
          />
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: "100%",
    height: height,
  },
  header: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 50,
    position: "relative",
  },
  logo: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#F3F0EC",
  },
  equalIcon: {
    width: 30,
    height: 30,
    resizeMode: "contain",
    position: "absolute",
    right: 20,
    top: 0,
  },
  titleContainer: {
    alignItems: "center",
    marginTop: 330,
    marginBottom: 10,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#F3F0EC",
    textAlign: "center",
  },
  searchBox: {
    backgroundColor: "#c2c0c095",
    padding: 20,
    borderRadius: 40,
    marginTop: 10,
    width: width * 0.9,
    alignSelf: "center",
    elevation: 5,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 10,
    paddingHorizontal: 15,
    marginBottom: 15,
    height: 50,
    backgroundColor: "transparent",
  },
  icon: {
    width: 25,
    height: 25,
    resizeMode: "contain",
    marginRight: 10,
  },
  input: {
    fontSize: 14,
    color: "#333",
    paddingHorizontal: 5,
  },
  rightIcon: {
    width: 20,
    height: 20,
    resizeMode: "contain",
    marginRight:60 // text aur icon ke beech gap
  },
  arrowBetween: {
    width: 16,
    height: 16,
    resizeMode: "contain",
    marginHorizontal: 4,
    tintColor: "#fff", // optional
  },
  button: {
    flexDirection: "row",
    backgroundColor: "#ffffff",
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 10,
    width: width * 0.6,
    marginLeft: 20,
  },
  buttonText: {
    color: "hsla(0, 46%, 5%, 1.00)",
    fontSize: 15,
    fontWeight: "bold",
  },
  arrowIcon: {
    width: 18,
    height: 18,
    resizeMode: "contain",
    marginLeft: 8,
  },
  divider: {
  height: 1,
  backgroundColor: "#e0e0e0",  // halka grey line
  marginVertical: 8,           // thoda upar niche gap
  width: "100%",
  alignSelf: "center",
},
});

export default Booknexttrip;

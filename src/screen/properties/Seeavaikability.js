import React from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  Dimensions,
} from "react-native";
import { useNavigation } from "@react-navigation/native"; 


const { width, height } = Dimensions.get("window");

const Seeavaikability = () => {
   const navigation = useNavigation()
  return (
    <View style={styles.background}>
      {/* Search Box */}
      <View style={styles.searchBox}>
        {/* Find a destination */}
        <View style={styles.inputContainer}>
          <Image
            source={require("../../res/img/location.png")}
            style={styles.icon}
          />
          <TextInput
            style={[styles.input, { flex: 1 }]}
            placeholder="Find a destination..."
            placeholderTextColor="#eee"
          />
          {/* 👇 Right side arrow */}
           <TouchableOpacity onPress={() => alert("Down arrow pressed!")}>
          <Image
            source={require("../../res/img/downarro.png")}
            style={styles.rightIcon}
          />
          </TouchableOpacity>
        </View>

        {/* Divider Line */}
        <View style={styles.divider} />

        {/* Check-in & Check-out */}
        <View style={styles.inputContainer}>
          <Image
            source={require("../../res/img/checkin.png")}
            style={styles.icon}
          />

          {/* Check-in */}
          <TextInput
            style={[styles.input, { flex: 0.35 }]}
            placeholder="Check-in"
            placeholderTextColor="#eee"
          />

          {/* 👇 Arrow between inputs */}
          <Image
            source={require("../../res/img/teer.png")}
            style={styles.arrowBetween}
          />

          {/* Check-out */}
          <TextInput
            style={[styles.input, { flex: 0.35 }]}
            placeholder="Check-out"
            placeholderTextColor="#eee"
          />
        </View>

        {/* Button */}
        <TouchableOpacity style={styles.button}onPress={()=> navigation.navigate("property")}>
          <Text style={styles.buttonText}>FIND A PROPERTY</Text>
          <Image
            source={require("../../res/img/buttonarro.png")}
            style={styles.arrowIcon}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: "100%",
    height: height,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#D9704B", // orange background
  },
  searchBox: {
    backgroundColor: "#ffffff90", // transparent white
    padding: 20,
    borderRadius: 40,
    width: width * 0.9,
    alignSelf: "center",
    elevation: 5,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 10,
    paddingHorizontal: 10,
    marginBottom: 10,
    height: 50,
  },
  icon: {
    width: 25,
    height: 25,
    resizeMode: "contain",
    marginRight: 50,
  },
  input: {
    fontSize: 14,
    color: "#000",
    paddingHorizontal: 5,
  },
  rightIcon: {
    width: 20,
    height: 20,
    resizeMode: "contain",
  marginRight:60,
    tintColor: "rgba(253, 250, 250, 1)",
  },
  arrowBetween: {
    width: 16,
    height: 16,
    resizeMode: "contain",
    marginHorizontal: 6,
    tintColor: "#f5f5f5ff",
  },
  button: {
    flexDirection: "row",
    backgroundColor: "#fff",
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 10,
    alignSelf: "center",
    width: width * 0.6,
  },
  buttonText: {
    color: "#000",
    fontSize: 15,
    fontWeight: "bold",
  },
  arrowIcon: {
    width: 18,
    height: 18,
    resizeMode: "contain",
    marginLeft: 8,
    tintColor: "#000",
  },
  divider: {
    width: "100%",
    height: 1,
    backgroundColor: "hsla(0, 9%, 96%, 1.00)",
    marginBottom: 15,
  },
});

export default Seeavaikability;

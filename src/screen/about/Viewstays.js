import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  TouchableOpacity,
  Image,
  Dimensions,
} from "react-native";
import { useNavigation } from "@react-navigation/native"; 

const { width, height } = Dimensions.get("window");

const Viewstays = () => {
   const navigation = useNavigation()
  return (
    <ImageBackground
      source={require("../../res/img/burjkhalifa.png")} // 👈 background image
      style={styles.background}
    >
      {/* Overlay (optional, for dim effect) */}
      <View style={styles.overlay} />

      {/* Content */}
      <View style={styles.content}>
        {/* Title */}
        <Text style={styles.title}>BOOK YOUR{"\n"} STAY NOW</Text>

        {/* Button */}
        <TouchableOpacity style={styles.button} onPress={()=> navigation.navigate("properties")}>
          <Text style={styles.buttonText}>VIEW STAYS</Text>
          <Image
            source={require("../../res/img/buttonarro.png")} // 👈 arrow icon image
            style={styles.arrowIcon}
          />
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  background: {
    width: width,
    height: height,
    justifyContent: "center",
    alignItems: "center",
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.3)", // dark overlay
  },
  content: {
    alignItems: "center",
    zIndex: 1,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#fff",
    textAlign: "center",
    marginBottom: 20,
  },
  button: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 30,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    marginRight: 10,
  },
  arrowIcon: {
    width: 18,
    height: 18,
    resizeMode: "contain",
  },
});

export default Viewstays;

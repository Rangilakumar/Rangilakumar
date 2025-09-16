import React from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  ImageBackground,
  Dimensions,
} from "react-native";

const { width, height } = Dimensions.get("window");

const Bookyourstay = () => {
  return (
    <ImageBackground
      source={require("../../res/img/img1.png")} // apna background image path
      style={styles.background}
      resizeMode="cover"
    >
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.logo}>SAM’Z</Text>
        <Image
          source={require("../../res/img/equall.png")} // equal icon
          style={styles.equalIcon}
        />
      </View>

      {/* Title & Content */}
      <View style={styles.contentBox}>
        <Text style={styles.title}>BOOK YOUR STAY{"\n"}
WITH SAM’Z</Text>
        <Text style={styles.mission}>
         EXPLORE OUR STUNNING PROPERTIES
        </Text>
      </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: width,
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
    color: "#fff",
  },
  equalIcon: {
    width: 25,
    height: 25,
    resizeMode: "contain",
    position: "absolute",
    right: 20,
  },
  contentBox: {
    flex: 1,
    justifyContent: "center",
    alignItems: "flex-start",
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 15,
    textAlign:"left",
    marginTop:220
  },
  mission: {
    fontSize: 16,
    color: "rgba(240, 240, 240, 1)",
    textAlign: "left",
    lineHeight: 22,
  },
});

export default Bookyourstay;

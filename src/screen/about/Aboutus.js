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

const Aboutus = () => {
  return (
    <ImageBackground
      source={require("../../res/img/marin.png")} // apna background image path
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
        <Text style={styles.title}>ABOUT US</Text>
        <Text style={styles.mission}>
          SHORT MISSION STATEMENT HERE ON{"\n"}
         THE SAM’Z BRAND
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
  },
  mission: {
    fontSize: 16,
    color: "#f0f0f0",
    textAlign: "left",
    lineHeight: 22,
  },
});

export default Aboutus;

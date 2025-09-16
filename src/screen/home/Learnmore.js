import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ImageBackground,
  Dimensions,
  ScrollView,
  Image,
} from "react-native";

const { width, height } = Dimensions.get("window");

const Learnmore = () => {
  return (
    <ImageBackground
      source={require("../../res/img/burjkhalifa.png")} // ✅ make sure this path is correct
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.overlay}>
        <ScrollView contentContainerStyle={styles.scrollContainer}>
          <Text style={styles.heading}>WHY SAM’Z?</Text>

          <View style={styles.textBox}>
            <Text style={styles.text}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec
              laoreet, nunc nec porttitor condimentum, orci nisl commodo enim,
              nec congue orci purus sit amet lacus.{"\n\n"}Vestibulum ante ipsum
              primis in faucibus orci luctus et ultrices posuere cubilia curae;
              Aenean fermentum dolor sed turpis efficitur, sit amet tincidunt
              est fermentum. Sed varius felis ut risus varius, nec convallis
              lectus malesuada. Aliquam erat volutpat. Etiam lacinia felis id
              tellus laoreet, vel tempor sapien dignissim. Sed nec felis ac
              sapien porttitor fringilla sed id lectus.
            </Text>
          </View>

          {/* ✅ Button with arrow inside */}
          <TouchableOpacity
            style={styles.button}
            onPress={() => console.log("LEARN MORE pressed")}
          >
            <Text style={styles.buttonText}>LEARN MORE</Text>
            <Image
              source={require("../../res/img/buttonarro.png")} // ✅ apna arrow icon yahan lagaye
              style={styles.arrowIcon}
            />
          </TouchableOpacity>
        </ScrollView>
      </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  background: {
    width: width,
    height: height,
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 40,
  },
  heading: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 20,
    textAlign: "center",
  },
  textBox: {
    backgroundColor: "#c2c0c095",
    padding: 20,
    borderRadius: 10,
    marginBottom: 30,
  },
  text: {
    fontSize: 16,
    color: "#ffffff",
    lineHeight: 22,
    textAlign: "justify",
  },
  button: {
    flexDirection: "row", // 👈 text + icon in one row
    alignItems: "center",
    backgroundColor: "rgba(245, 233, 233, 1)",
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 40,
  },
  buttonText: {
    color: "rgba(17, 16, 16, 1)",
    fontSize: 16,
    fontWeight: "bold",
    marginRight: 10, // space between text and arrow
  },
  arrowIcon: {
    width: 20,
    height: 22,
    resizeMode: "contain",
  },
});

export default Learnmore;

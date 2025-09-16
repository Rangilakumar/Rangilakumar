import React from "react";
import { View, Text, Image, StyleSheet, Dimensions, ScrollView } from "react-native";

const { width } = Dimensions.get("window");

const Insertcouple = () => {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Image Section */}
      <View style={styles.imageWrapper}>
        {/* Main Image */}
        <Image
          source={require("../../res/img/bitch.png")}
          style={styles.mainImage}
        />

        {/* Small Image Left (sirf left side bahar) */}
        <Image
          source={require("../../res/img/firstimg.png")}
          style={[styles.smallImage, { left: -20, top: '70%', marginTop: -60 }]} // vertical center
        />

        {/* Small Image Right (sirf right side bahar) */}
        <Image
          source={require("../../res/img/secondimg.png")}
          style={[styles.smallImage, { right: -20, top: '20%', marginTop: -60 }]} // vertical center
        />
      </View>

      {/* Text Section */}
      <View style={styles.textBox}>
        <Text style={styles.text}>
          Insert a couple short paragraphs about the Sam’z brand, USPs and ethos.
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec laoreet,
          nunc nec porttitor condimentum, orci nisl commodo enim, nec congue orci
          purus sit amet lacus.
        </Text>

        <Text style={[styles.text, { marginTop: 15 }]}>
          Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere
          cubilia curae; Aenean fermentum dolor sed turpis efficitur, sit amet
          tincidunt est fermentum. Sed varius felis ut risus varius, nec convallis
          lectus malesuada. Aliquam erat volutpat. Etiam lacinia felis id tellus
          laoreet, vel tempor sapien dignissim. Sed nec felis ac sapien porttitor
          fringilla sed id lectus.
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    padding: 20,
    marginTop: 40,
    marginBottom:50
  },
  imageWrapper: {
    width: width * 0.7,
    height: 350,
    marginBottom: 20,
    position: "relative",
    alignItems: "center",
    justifyContent: "center",
  },
  mainImage: {
    width: "100%",
    height: "100%",
    borderRadius: 12,
  },
  smallImage: {
    width: 100,
    height: 120,
    borderRadius: 10,
    position: "absolute",
  },
  textBox: {
    width: "100%",
  },
  text: {
    fontSize: 15,
    color: "#333",
    textAlign: "center",
    lineHeight: 22,
  },
});

export default Insertcouple;

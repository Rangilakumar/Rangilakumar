import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  Dimensions,
} from "react-native";

const { width } = Dimensions.get("window");

const Desertcamp = () => {
  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 15 }}>
      {/* Heading */}
      <Text style={styles.heading}>INTIMATE DESERT{"\n"} CAMP</Text>

      {/* Rating Row */}
      <View style={styles.ratingRow}>
        <Image
          source={require("../../res/img/sixtharro.png")} // arrow icon
          style={styles.icon}
        />
        <Image
          source={require("../../res/img/star1.png")} // star icon
          style={styles.icon}
        />
        <Text style={styles.ratingText}>5.0</Text>
        <Text style={styles.reviewText}>(36 reviews)</Text>
      </View>

      {/* Description */}
      <Text style={styles.description}>
        Tour description here. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus vel
        sapien euismod, bibendum eros a, fermentum odio. Nulla non arcu at lorem facilisis ultrices.
        Sed blandit ipsum nec ex suscipit, eget condimentum metus sagittis. Pellentesque commodo est
        sed ultricies tempor. Maecenas ac lectus et ipsum fringilla euismod. Integer aliquet, massa
        a vulputate feugiat, nisi nulla luctus est, at dictum justo mi at sem. Suspendisse ac eros
        sed odio vestibulum suscipit in vel magna.

        {"\n\n"}

        Curabitur tincidunt magna vel elit faucibus volutpat. Fusce dignissim, justo vitae tincidunt
        facilisis, risus lorem hendrerit sapien, ut cursus elit nisl non augue. Proin sed massa
        suscipit, imperdiet eros eget, blandit lorem. Nunc vel suscipit est. Morbi luctus turpis in
        dui eleifend facilisis. Sed pretium, augue non gravida faucibus, sem libero ullamcorper
        risus, sed luctus nunc arcu eget quam. Aenean sit amet nisl bibendum, euismod risus sed,
        ultricies velit. Integer fermentum tortor ac nisi sodales, ut sodales orci ultricies.

        {"\n\n"}

        Mauris luctus, mi ac venenatis iaculis, libero arcu varius purus, ac feugiat mi magna sit
        amet mauris. Vestibulum imperdiet ligula eget mi fermentum, vel facilisis mauris suscipit.
        Vivamus vitae ante at velit varius faucibus. Pellentesque nec blandit neque. Etiam dapibus
        feugiat felis, sit amet elementum purus tristique nec. Quisque dictum eros id arcu commodo,
        sit amet pretium arcu cursus. In vehicula metus nec felis elementum, a vehicula nulla
        eleifend. Sed eget viverra lorem, nec interdum arcu.
      </Text>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
  },
  heading: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#000",
    marginBottom: 10,
    textAlign: "left",
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
  },
  icon: {
    width: 20,
    height: 20,
    resizeMode: "contain",
    marginRight: 6,
  },
  ratingText: {
    fontSize: 16,
    fontWeight: "bold",
    marginRight: 4,
    color: "#000",
  },
  reviewText: {
    fontSize: 14,
    color: "#555",
  },
  description: {
    fontSize: 15,
    color: "#333",
    lineHeight: 22,
    textAlign: "justify",
  },
});

export default Desertcamp;

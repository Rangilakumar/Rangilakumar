import React from "react";
import { View, Text, Image, StyleSheet, ScrollView, Dimensions } from "react-native";

const { width } = Dimensions.get("window");

const uspData = [
  {
    title: "USP TITLE 1",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec laoreet, nunc nec porttitor condimentum, orci nisl commodo enim, nec congue orci purus sit amet lacus.",
  },
  {
    title: "USP TITLE 2",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec laoreet, nunc nec porttitor condimentum, orci nisl commodo enim, nec congue orci purus sit amet lacus.",
  },
  {
    title: "USP TITLE 3",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec laoreet, nunc nec porttitor condimentum, orci nisl commodo enim, nec congue orci purus sit amet lacus.",
  },
];

const Usptitle = () => {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* OUR PURPOSE Section */}
      <View style={styles.section}>
        <Text style={styles.headingPurpose}>OUR PURPOSE</Text>
        <Text style={styles.textPurpose}>
          Touch on the brand story and give insight into the brand story.
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec laoreet,
          nunc nec porttitor condimentum, orci nisl commodo enim, nec congue orci
          purus sit amet lacus.
        </Text>
        <Text style={styles.textPurpose}>
          Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere
          cubilia curae; Aenean fermentum dolor sed turpis efficitur, sit amet tincidunt
          est fermentum.
        </Text>
        <Image
          source={require("../../res/img/purpose.png")}
          style={styles.centerImage}
        />
      </View>

      {/* USP Section */}
      <View style={styles.section}>
        {uspData.map((item, index) => (
          <View key={index} style={styles.uspBox}>
            <Text style={styles.headingUSP}>{item.title}</Text>
            <Text style={styles.textUSP}>{item.description}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#CDB498",
    padding: 20,
  },
  section: {
    marginBottom: 30,
  },
  headingPurpose: {
    fontSize: 22,
    fontWeight: "bold",
    color: "rgba(243, 236, 236, 1)",
    marginBottom: 15,
    textAlign: "left",
    alignSelf: "flex-start",
  },
  textPurpose: {
    fontSize: 15,
    color: "rgba(245, 237, 237, 1)",
    textAlign: "left",
    lineHeight: 22,
    marginBottom: 10,
  },
  centerImage: {
    width: width * 0.8,
    height: 250,
    borderRadius: 12,
    marginTop: 20,
    alignSelf: "center",
    resizeMode: "cover",
  },
  uspBox: {
    width: width - 40,
    backgroundColor: "#f8f8f8",
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 5,
    elevation: 3,
    alignSelf: "center",
  },
  headingUSP: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#222",
    marginBottom: 8,
  },
  textUSP: {
    fontSize: 14,
    color: "#444",
    lineHeight: 20,
  },
});

export default Usptitle;

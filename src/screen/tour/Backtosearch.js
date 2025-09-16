import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  Dimensions,
} from "react-native";
import { useNavigation } from "@react-navigation/native"; 

const { width } = Dimensions.get("window");

const Backtosearch = () => {
  const [showIncluded, setShowIncluded] = useState(true); // default open
  const [showNotIncluded, setShowNotIncluded] = useState(false);
   const navigation = useNavigation()

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 15 }}>
      {/* Additional Information Heading */}
      <Text style={styles.heading}>Additional Information</Text>

      {/* What's Included */}
      <TouchableOpacity
        style={styles.row}
        onPress={() => setShowIncluded(!showIncluded)}
      >
        <Text style={styles.subHeading}>What’s included</Text>
        <Image
          source={
            showIncluded
              ? require("../../res/img/line.png") // 👈 minus icon
              : require("../../res/img/plus.png") // 👈 plus icon
          }
          style={styles.rightIcon}
        />
      </TouchableOpacity>

      {showIncluded && (
        <Text style={styles.description}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec laoreet,
          nunc nec porttitor condimentum, orci nisl commodo enim, nec congue orci
          purus sit amet lacus.
          {"\n\n"}
          Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere
          cubilia curae; Aenean fermentum dolor sed turpis efficitur, sit amet
          tincidunt est fermentum. Sed varius felis ut risus varius, nec convallis
          lectus malesuada. Aliquam erat volutpat. Etiam lacinia felis id tellus
          laoreet, vel tempor sapien dignissim. Sed nec felis ac sapien porttitor
          fringilla sed id lectus.
        </Text>
      )}

      {/* What's Not Included */}
      <TouchableOpacity
        style={[styles.row, { marginTop: 20 }]}
        onPress={() => setShowNotIncluded(!showNotIncluded)}
      >
        <Text style={styles.subHeading}>What’s not included</Text>
        <Image
          source={
            showNotIncluded
              ? require("../../res/img/line.png")
              : require("../../res/img/plus.png")
          }
          style={styles.rightIcon}
        />
      </TouchableOpacity>

      {showNotIncluded && (
        <Text style={styles.description}>
          ❌ Flights to Dubai not included. {"\n"}
          ❌ Personal expenses not included. {"\n"}
          ❌ Travel insurance not included.
        </Text>
      )}

      {/* Back to Search Button */}
      <TouchableOpacity style={styles.button}onPress={()=> navigation.navigate("contact")}>
        <Text style={styles.buttonText}>BACK TO SEARCH</Text>
        <Image
          source={require("../../res/img/buttonarro.png")}
          style={styles.buttonArrow}
        />
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
    marginBottom: 40,
  },
  heading: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#000",
    marginBottom: 15,
    marginTop: 30,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  subHeading: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#000",
    marginTop: 30,
  },
  rightIcon: {
    width: 25,
    height: 25,
    resizeMode: "contain",
    marginTop: 30,
  },
  description: {
    fontSize: 15,
    color: "#333",
    lineHeight: 22,
    textAlign: "justify",
    marginTop: 20,
  },
  button: {
    flexDirection: "row",
    backgroundColor: "rgba(241, 238, 238, 1)",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 25,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 80,
    alignSelf: "center",
    width: width * 0.5,
  },
  buttonText: {
    flex: 1,
    textAlign: "center",
    color: "rgba(20, 18, 18, 1)",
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

export default Backtosearch;

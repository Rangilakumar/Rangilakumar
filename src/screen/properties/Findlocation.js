import React from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  FlatList,
  Dimensions,
  ScrollView,
  TouchableOpacity,
} from "react-native";

const { width } = Dimensions.get("window");

const properties = [
  {
    id: "1",
    name: "THE PALM",
    image: require("../../res/img/img1.png"),
    likes: 6,
    dislikes: 3,
  },
  {
    id: "2",
    name: "THE OASIS",
    image: require("../../res/img/marin.png"),
    likes: 10,
    dislikes: 2,
  },
  {
    id: "3",
    name: "BEACH VILLA",
    image: require("../../res/img/marin1.png"),
    likes: 12,
    dislikes: 1,
  },
  {
    id: "4",
    name: "MOUNTAIN VIEW",
    image: require("../../res/img/marin2.png"),
    likes: 8,
    dislikes: 2,
  },
  {
    id: "5",
    name: "CITY LIGHTS",
    image: require("../../res/img/marin3.png"),
    likes: 15,
    dislikes: 4,
  },
];

const Findlocation = () => {
  return (
    <ScrollView style={styles.container}>
      {/* FlatList Vertical */}
      <FlatList
        data={properties}
        keyExtractor={(item) => item.id}
        scrollEnabled={false} // kyunki already ScrollView hai
        renderItem={({ item }) => (
          <View style={styles.card}>
            {/* Image */}
            <Image source={item.image} style={styles.image} />

            {/* Title */}
            <Text style={styles.name}>{item.name}</Text>

            {/* Icons Row */}
            <View style={styles.iconRow}>
              <View style={styles.iconWrap}>
                <Image
                  source={require("../../res/img/like.png")} // 👍 image
                  style={styles.icon}
                />
                <Text style={styles.iconText}>{item.likes}</Text>
              </View>
              <View style={styles.iconWrap}>
                <Image
                  source={require("../../res/img/deslike.png")} // 👎 image
                  style={styles.icon}
                />
                <Text style={styles.iconText}>{item.dislikes}</Text>
              </View>
            </View>

            {/* SEE AVAILABILITY Button */}
            <TouchableOpacity style={styles.button}>
              <Text style={styles.buttonText}>SEE AVAILABILITY</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
    paddingVertical: 20,
  },
  card: {
    // backgroundColor remove kiya
    borderRadius: 15,
    marginBottom: 30,
    marginHorizontal: 15,
    padding: 10,
    alignItems: "center",
  },
  image: {
    width: "100%",
    height: 250,
    borderRadius: 12,
    marginBottom: 12,
  },
  name: {
    fontSize: 18,
    fontWeight: "600",
    textAlign: "center",
    marginBottom: 10,
  },
  iconRow: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 40,
    marginBottom: 15,
  },
  iconWrap: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  icon: {
    width: 22,
    height: 22,
    resizeMode: "contain",
  },
  iconText: {
    fontSize: 14,
    color: "#333",
  },
  button: {
    backgroundColor: "transparent", // transparent background
    borderWidth: 1.5,
    borderColor: "rgba(245, 242, 241, 1)", // orange outline
    paddingVertical: 6,
    paddingHorizontal: 18,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 5,
    alignSelf: "center",
  },
  buttonText: {
    color: "#141212ff", // orange text
    fontSize: 13,
    fontWeight: "bold",
  },
});

export default Findlocation;

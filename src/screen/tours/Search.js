import React from "react";
import {
  View,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  Dimensions,
  Text,
} from "react-native";
import { useNavigation } from "@react-navigation/native"; 

const { width, height } = Dimensions.get("window");


const Search = () => {
  const navigation = useNavigation()
  
  return (
    <View style={styles.background}>
      {/* Search Box */}
      <View style={styles.searchBox}>
        {/* Adventure Type */}
        <View style={styles.inputContainer}>
          <Image source={require("../../res/img/mountains.png")} style={styles.icon} />
          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.input}
              placeholder="Adventure Type"
              placeholderTextColor="#555"
            />
             <TouchableOpacity onPress={() => alert("Down arrow pressed!")}>
            <Image
              source={require("../../res/img/downarro.png")}
              style={styles.rightIcon}
            />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.divider} />

        {/* Guests */}
        <View style={styles.inputContainer}>
          <Image source={require("../../res/img/guest.png")} style={styles.icon} />
          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.input}
              placeholder="1 Guest"
              placeholderTextColor="#555"
            />
             <TouchableOpacity onPress={() => alert("Down arrow pressed!")}>
            <Image
              source={require("../../res/img/downarro.png")}
              style={styles.rightIcon}
            />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.divider} />

        {/* Select a Date */}
        <View style={styles.inputContainer}>
          <Image source={require("../../res/img/checkin.png")} style={styles.icon} />
          <TextInput
            style={styles.input}
            placeholder="Select a Date"
            placeholderTextColor="#555"
          />
        </View>

        {/* Button */}
        <TouchableOpacity style={styles.button}onPress={()=> navigation.navigate("tour")}>
          <Text style={styles.buttonText}>SEARCH</Text>
          <Image
            source={require("../../res/img/buttonarro.png")}
            style={styles.buttonArrow}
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
    justifyContent: "flex-start",
    alignItems: "center",
    backgroundColor: "#D9704B",
  
  },
  searchBox: {
    backgroundColor: "#ffffffcc",
    padding: 20,
    borderRadius: 20,
    width: width * 0.9,
    alignSelf: "center",
    elevation: 5,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
  },
  icon: {
    width: 22,
    height: 22,
    resizeMode: "contain",
    tintColor: "#000",
    marginRight: 8,
  },
  inputWrapper: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    marginRight:150
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: "#000",
    paddingRight: 1, // 👈 text aur arrow ke bich gap kam
  },
  rightIcon: {
    width: 16,
    height: 16,
    resizeMode: "contain",
    tintColor: "#000",
    marginLeft: 2, // 👈 text ke bilkul sath
  },
  divider: {
    width: "100%",
    height: 1,
    backgroundColor: "rgba(146, 142, 142, 1)",
    marginVertical: 8,
  },
  button: {
    flexDirection: "row",
    backgroundColor: "#fff",
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 20,
    alignSelf: "center",
    width: width * 0.4,
  },
  buttonText: {
    flex: 1,
    textAlign: "center",
    color: "#000",
    fontSize: 15,
    fontWeight: "bold",
  },
  buttonArrow: {
    width: 18,
    height: 18,
    resizeMode: "contain",
    tintColor: "#000",
    marginLeft: 8,
  },
});

export default Search;

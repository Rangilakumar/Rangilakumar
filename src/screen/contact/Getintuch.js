import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  ImageBackground,
  Image,
} from "react-native";
import { useNavigation } from "@react-navigation/native"; 

const Getintuch = () => {
   const navigation = useNavigation()
  const [form, setForm] = useState({
    first: "",
    last: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (key, val) =>
    setForm((prev) => ({ ...prev, [key]: val }));

  return (
    <ImageBackground
      source={require("../../res/img/seventh.png")} // background image
      style={styles.bg}
      resizeMode="cover"
    >
      <ScrollView contentContainerStyle={styles.container}>
        {/* SEE MORE button */}
        <TouchableOpacity style={styles.seeMoreBtn}>
          <Text style={styles.seeMoreText}>SEE MORE</Text>
        </TouchableOpacity>

        {/* Transparent Box */}
        <View style={styles.box}>
          <Text style={styles.heading}>GET IN TOUCH</Text>

          {/* Inputs */}
          <TextInput
            style={styles.input}
            placeholder="First name"
            placeholderTextColor="#999"
            value={form.first}
            onChangeText={(t) => handleChange("first", t)}
          />
          <TextInput
            style={styles.input}
            placeholder="Last name"
            placeholderTextColor="#999"
            value={form.last}
            onChangeText={(t) => handleChange("last", t)}
          />
          <TextInput
            style={styles.input}
            placeholder="Email"
            placeholderTextColor="#999"
            keyboardType="email-address"
            value={form.email}
            onChangeText={(t) => handleChange("email", t)}
          />

          {/* Phone input with Icon */}
          <View style={styles.inputWithIcon}>
            <Image
              source={require("../../res/img/phone.png")}
              style={styles.flagIcon}
              resizeMode="contain"
            />
            <TextInput
              style={styles.inputFlex}
              placeholder="Phone"
              placeholderTextColor="#999"
              keyboardType="phone-pad"
              value={form.phone}
              onChangeText={(t) => handleChange("phone", t)}
            />
          </View>

          {/* Message */}
          <TextInput
            style={[styles.input, { height: 150, textAlignVertical: "top" }]}
            placeholder="Message"
            placeholderTextColor="#999"
            value={form.message}
            multiline
            onChangeText={(t) => handleChange("message", t)}
          />

          {/* Submit Button */}
          <TouchableOpacity style={styles.submitBtn}onPress={()=> navigation.navigate("menu")}>
            <Text style={styles.submitText}>SUBMIT</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  bg: { flex: 1, width: "100%", height: "100%" },
  container: {
    flexGrow: 1,
    justifyContent: "center",
    padding: 30,
    minHeight: "100%",
  },
  seeMoreBtn: {
    backgroundColor: "#fff",
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 20,
    alignSelf: "flex-start",
    marginBottom: 60,
    marginTop: 30,
  },
  seeMoreText: { color: "#24150C", fontWeight: "700" },
  box: {
    backgroundColor: "#ffffff96",
    borderRadius: 12,
    padding: 20,
  },
  heading: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 30,
    textAlign: "center",
    color: "#afa8a8ff",
  },
  input: {
    backgroundColor: "#fff",
    borderRadius: 18,
    paddingHorizontal: 15,
    paddingVertical: 12,
    fontSize: 14,
    marginBottom: 12,
    color: "#000",
  },
  inputWithIcon: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 18,
    marginBottom: 12,
    paddingHorizontal: 12,
  },
  flagIcon: {
    width: 28,
    height: 18,
    marginRight: 8,
  },
  inputFlex: {
    flex: 1,
    fontSize: 14,
    paddingVertical: 10,
    color: "#000",
  },
  submitBtn: {
    backgroundColor: "rgba(245, 240, 236, 1)",
    paddingVertical: 8,       // 👈 height chhoti
    paddingHorizontal: 30,    // 👈 width control
    borderRadius: 12,
    alignSelf: "center",      // 👈 center me chhota button
    marginTop: 10,
  },
  submitText: {
    color: "rgba(19, 15, 15, 1)",
    fontWeight: "600",
    fontSize: 14,
  },
});

export default Getintuch;

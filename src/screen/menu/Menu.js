import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image, ScrollView } from "react-native";
import { useNavigation } from "@react-navigation/native"; 

const Menu = () => {
   const navigation = useNavigation()
  return (
    <View style={styles.container}>
      {/* Close Icon */}
      <TouchableOpacity style={styles.closeBtn}>
        <Image
          source={require("../../res/img/cross.png")} // ❌ cross image
          style={styles.closeIcon}
        />
      </TouchableOpacity>

      <ScrollView contentContainerStyle={styles.menuWrapper}>
        {/* Menu Items */}
        <TouchableOpacity style={styles.menuItem}onPress={()=> navigation.navigate("Home")}>
          <Text style={styles.menuText}>HOME</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.menuItem}>
          <Text style={styles.menuText}>APARTMENTS</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.menuItem}>
          <Text style={styles.menuText}>ABOUT US</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.menuItem}>
          <Text style={styles.menuText}>TOURS</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.menuItem}>
          <Text style={styles.menuText}>CONTACT US</Text>
        </TouchableOpacity>

        {/* Login Button */}
        <TouchableOpacity style={styles.loginBtn}>
          <Image
            source={require("../../res/img/login.png")} // login icon
            style={styles.loginIcon}
          />
          <Text style={styles.loginText}>Login</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Social Icons */}
      <View style={styles.socialRow}>
        <Image source={require("../../res/img/facebook.png")} style={styles.socialIcon} />
        <Image source={require("../../res/img/insta.png")} style={styles.socialIcon} />
        <Image source={require("../../res/img/ticktok.png")} style={styles.socialIcon} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,                        // full screen
    backgroundColor: "#24150CCC",   // background color
    padding: 20,
  },
  closeBtn: {
    alignSelf: "flex-start",
    marginBottom: 20,
    marginTop:30
  },
  closeIcon: {
    width: 24,
    height: 24,
    resizeMode: "contain",
  },
  menuWrapper: {
    alignItems: "flex-start", // sab button left side
  },
  menuItem: {
    paddingVertical: 12,
  },
  menuText: {
    fontSize: 18,
    fontWeight: "500",
    color: "#f3ecec",
    marginTop: 30,
  },
  loginBtn: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 20,
  },
  loginIcon: {
    width: 20,
    height: 20,
    marginRight: 8,
    resizeMode: "contain",
    marginTop: 20,
  },
  loginText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#f0e7e7",
    marginTop: 20,
  },
  socialRow: {
    flexDirection: "row",
    marginTop: "auto", // bottom me fix karega
  },
  socialIcon: {
    width: 28,
    height: 28,
    marginRight: 15,
    resizeMode: "contain",
    marginTop: 30,
  },
});

export default Menu;

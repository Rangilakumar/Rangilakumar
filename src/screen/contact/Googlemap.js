import React from "react";
import { View, Text, StyleSheet, Image } from "react-native";

const Googlemap = () => {
  return (
    <View style={styles.container}>
      <View style={styles.box}>
        {/* Location */}
        <Image source={require("../../res/img/newlocation.png")} style={styles.icon} />
        <Text style={styles.text}>
          Tamani Arts Offices, 1019, Business Bay, Dubai
        </Text>

        {/* Call */}
        <Image source={require("../../res/img/call.png")} style={styles.icon} />
        <Text style={styles.text}>+971 4 882 7864</Text>

        {/* Message */}
        <Image source={require("../../res/img/email.png")} style={styles.icon} />
        <Text style={styles.text}>info@samholidays.ae</Text>

        {/* Google Maps */}
        <Text style={styles.mapsText}>GOOGLE MAPS{"\n"} WIDGET</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 20,
    marginTop:40,
    marginBottom:30
  },
  box: {
    alignItems: "center",
  },
  icon: {
    width: 40,
    height: 30,
    resizeMode: "contain",
    marginBottom: 10, // icon aur text ke beech halka gap
  },
  text: {
    fontSize: 16,
    color: "#24150C",
    textAlign: "center",
    marginBottom: 100, // har block ke beech 30 gap
  },
  mapsText: {
    fontSize: 20,
    fontWeight: "700",
    color: "#24150C",
    textAlign: "center",
    marginTop: 50,
  },
});

export default Googlemap;

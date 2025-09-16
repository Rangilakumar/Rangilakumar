import React from "react";
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Image,
  ScrollView,
  Dimensions,
} from "react-native";

const { width } = Dimensions.get("window");

const Join = () => {
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        {/* Mailing list */}
        <View style={styles.mailingWrap}>
          <Text style={styles.mailingTitle}>JOIN OUR MAILING LIST</Text>

          <View style={styles.inputRow}>
            <TextInput
              placeholder="email address"
              placeholderTextColor="#bfaea0"
              style={styles.input}
              keyboardType="email-address"
              autoCapitalize="none"
            />
            <TouchableOpacity style={styles.signupBtn}>
              <Text style={styles.signupText}>SIGN UP</Text>
              <Image
    source={require("../../res/img/buttonarro.png")}  // 👈 apna arrow icon yaha
    style={styles.arrowIcon}
    resizeMode="contain"
  />
            </TouchableOpacity>
          </View>
        </View>

        {/* HOMES + CUSTOMER SUPPORT + TOURS */}
        <View style={styles.linksRow}>
          {/* HOMES (left column) */}
          <View style={styles.col}>
            <Text style={styles.colHeader}>HOMES</Text>
            {[
              "ABOUT US",
              "OUR HOMES",
              "GUEST REVIEWS",
              "FAQ",
              "CONTACT US",
              "TERMS & CONDITIONS",
            ].map((t) => (
              <Text key={t} style={styles.linkText}>
                {t}
              </Text>
            ))}
          </View>

          {/* Right column = CUSTOMER SUPPORT + TOURS */}
          <View style={styles.col}>
            <Text style={styles.colHeader}>CUSTOMER SUPPORT</Text>
            {[
              "HELP CENTRE",
              "MANAGE MY BOOKING",
              "FAQ",
              "GUEST PORTAL LOGIN",
            ].map((t) => (
              <Text key={t} style={styles.linkText}>
                {t}
              </Text>
            ))}

            <View style={{ marginTop: 20 }}>
              <Text style={styles.colHeader}>TOURS</Text>
              {[
                "ABOUT US",
                "OUR EXPERIENCES",
                "PRIVATE BESPOKE TOURS",
                "TESTIMONIALS",
                "FAQ",
                "TERMS & CONDITIONS",
              ].map((t) => (
                <Text key={t} style={styles.linkText}>
                  {t}
                </Text>
              ))}
            </View>
          </View>
        </View>

        {/* Logo + Contact */}
        <View style={styles.brandRow}>
          <Image
            source={require("../../res/img/join.png")}
            style={styles.logo}
            resizeMode="contain"
          />
          <View style={styles.contact}>
            <Text style={styles.brandName}>SAMZ HOLIDAYS LLC</Text>
            <Text style={styles.contactText}>
              Tamani Arch Offices, 1019, Business Bay, Dubai
            </Text>
            <Text style={styles.contactText}>+971 4 602 7864</Text>
            <Text style={styles.contactText}>info@samzholiday.ae</Text>
          </View>
        </View>

        {/* Bottom footer box */}
        <View style={styles.footerBox}>
          <Text style={styles.footerText}>
            PRIVACY POLICY | COOKIE POLICY | TERMS & CONDITIONS — SAMZ HOLIDAYS © 2025
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Join;

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#2b1d13" },
  container: {
    padding: 20,
    alignItems: "center",
    backgroundColor: "#2b1d13",
  },

  // Mailing List
  mailingWrap: { width: "100%", marginBottom: 30 },
  mailingTitle: {
    color: "#fff",
    fontSize: 13,
    marginBottom: 8,
    fontWeight: "600",
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 25,
    overflow: "hidden",
  },
  input: {
    flex: 1,
    paddingHorizontal: 16,
    height: 44,
    color: "#000",
    fontSize: 13,
  },
  signupBtn: {
  flexDirection: "row",   // text + arrow ek line me
  alignItems: "center",
  backgroundColor: "rgba(240, 233, 227, 1)",
  paddingHorizontal: 16,
  paddingVertical: 10,
  borderRadius: 25,
},
signupText: {
  color: "#080404ff",
  fontWeight: "700",
  fontSize: 13,
  marginRight: 6,  // text aur arrow ke beech gap
},
arrowIcon: {
  width: 14,
  height: 14,
},


  // Links Row
  linksRow: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 30,
  },
  col: { width: "45%" },
  colHeader: {
    color: "#fff",
    fontWeight: "700",
    marginBottom: 10,
    fontSize: 14,
  },
  linkText: {
    color: "#d9cbbd",
    fontSize: 12,
    marginBottom: 6,
  },

  // Logo + Contact
  brandRow: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 30,
  },
  logo: { width: 120, height: 120, marginRight: 20 },
  contact: { flex: 1 },
  brandName: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 14,
    marginBottom: 6,
  },
  contactText: { color: "#d9cbbd", fontSize: 12, marginBottom: 4 },

  // Footer Box
  footerBox: {
    width: "100%",
    borderRadius: 10,
    backgroundColor: "#bca58f",
    padding: 12,
    alignItems: "center",
    marginBottom: 10,
  },
  footerText: {
    color: "#2b1d13",
    fontSize: 10,
    textAlign: "center",
  },
});

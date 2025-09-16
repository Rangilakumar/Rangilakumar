import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image, ScrollView } from "react-native";

/**
 * SAMZ FAQ Screen
 *
 * Expected local assets (put these in your ../img folder or update paths):
 *  - equal.png  (for the header right beside SAMZ)
 *  - plus.png   (for collapsed FAQ items)
 *  - minus.png  (for expanded FAQ items — a.k.a. dash icon)
 */

const LOREM = `Lorem ipsum dolor sit amet, consectetur
adipiscing elit. Donec laoreet, nunc nec porttitor condimentum, 
orci nisl commodo enim, nec congue orci purus sit amet lacus.\n\nVestibulum 
ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae;
Aenean fermentum dolor sed turpis efficitur, sit amet tincidunt est fermentum.
Sed varius felis ut risus varius, nec convallis lectus malesuada. Aliquam erat volutpat.
Etiam lacinia felis id tellus laoreet, vel tempor sapien dignissim.
ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae;
Aenean fermentum dolor sed turpis efficitur, sit amet tincidunt est fermentum.
Sed varius felis ut risus varius, nec convallis lectus malesuada. Aliquam erat volutpat.
Etiam lacinia felis id tellus laoreet, vel tempor sapien dignissim.`;


const Askedquestion = () => {
  const [open, setOpen] = useState({ q1: true, q2: false, q3: false });

  const toggle = (key) => setOpen((p) => ({ ...p, [key]: !p[key] }));

  const Item = ({ title, isOpen, onPress, children, last = false }) => (
    <View style={[styles.itemContainer, last && { marginBottom: 16 }]}>
      <TouchableOpacity onPress={onPress} activeOpacity={0.7} style={styles.itemHeader}>
        <Text style={styles.itemTitle}>{title}</Text>
        <Image
          source={isOpen ? require("../../res/img/line.png") : require("../../res/img/plus.png")}
          style={styles.icon}
          resizeMode="contain"
        />
      </TouchableOpacity>
      {isOpen && (
        <View style={styles.itemBody}>
          <Text style={styles.itemText}>{children}</Text>
        </View>
      )}
      <View style={styles.divider} />
    </View>
  );

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Top Heading Row: SAMZ + equal icon */}
      <View style={styles.headerRow}>
        <Text style={styles.samz}>SAMZ</Text>
        <Image source={require("../../res/img/equall.png")} style={styles.equalIcon} resizeMode="contain" />
      </View>

      {/* FAQ Heading */}
      <Text style={styles.faqHeading}>FREQUENTLY ASKED {"\n"}QUESTIONS</Text>
      <Text style={styles.faqSub}>Before getting in touch, see if we’ve already answered your question in our FAQ.</Text>

      {/* FAQ Items */}
      <Item title="Question 1" isOpen={open.q1} onPress={() => toggle("q1")}> {LOREM} </Item>
      <Item title="Question 2" isOpen={open.q2} onPress={() => toggle("q2")}>
        {/* Add your answer here if needed */}
      </Item>
      <Item title="Question 3" isOpen={open.q3} onPress={() => toggle("q3")} last>
        {/* Add your answer here if needed */}
      </Item>

      {/* Bottom Divider */}
      <View style={[styles.divider, { marginTop: 8 }]} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#492611ff",
  },
  content: {
    padding: 16,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
    marginLeft:130,
    marginTop:25
  },
  samz: {
    fontSize: 28,
    fontWeight: "800",
    letterSpacing: 1,
    marginRight: 8,
    color: "#fff",
  },
  equalIcon: {
    width: 22,
    height: 22,
    marginLeft:90,
    marginTop:10
  },
  faqHeading: {
    marginTop: 8,
    fontSize: 17,
    fontWeight: "700",
    letterSpacing: 0.5,
    color: "#fff",
  },
  faqSub: {
    marginTop: 6,
    fontSize: 13,
    lineHeight: 18,
    color: "#ccc",
  },
  itemContainer: {
    marginTop: 16,
  },
  itemHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 12,
  },
  itemTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: "#fff",
  },
  icon: {
    width: 18,
    height: 18,
    tintColor: "#fff",
  },
  itemBody: {
    paddingBottom: 12,
  },
  itemText: {
    fontSize: 13,
    lineHeight: 19,
    color: "#ddd",
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: "#555",
    width: "100%",
  },
});

export default Askedquestion;
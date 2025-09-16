import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image, ScrollView } from "react-native";

const sections = [
  {
    title: "Neighbourhood",
    content: `Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec laoreet, nunc nec porttitor condimentum, 
orci nisl commodo enim, nec congue orci purus sit amet lacus. 

Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; 
Aenean fermentum dolor sed turpis efficitur, sit amet tincidunt est fermentum. Sed varius felis ut risus varius, 
nec convallis lectus malesuada. Aliquam erat volutpat. Etiam lacinia felis id tellus laoreet, vel tempor sapien 
dignissim. Sed nec felis ac sapien porttitor fringilla sed id lectus.`,
  },
  { title: "Arrival", content: "Arrival details will be shown here." },
  { title: "House rules", content: "House rules policy details here." },
  { title: "About", content: "About policy details here." },
  { title: "Access", content: "Access policy details here." },
  { title: "information", content: "information policy details here." },
  { title: "Cancellation policy", content: "Cancellation policy details here." },
];

const Additionalinformation = () => {
  const [openIndex, setOpenIndex] = useState(0); // by default "Neighbourhood" open

  const toggleSection = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.heading}>Additional Information</Text>

      {sections.map((section, index) => (
        <View key={index} style={styles.section}>
          <TouchableOpacity
            style={styles.sectionHeader}
            onPress={() => toggleSection(index)}
          >
            <Text style={styles.sectionTitle}>{section.title}</Text>
            <Image
              source={
                openIndex === index
                  ? require("../../res/img/line.png") // minus icon
                  : require("../../res/img/plus.png") // plus icon
              }
              style={styles.icon}
            />
          </TouchableOpacity>

          {openIndex === index && (
            <Text style={styles.content}>{section.content}</Text>
          )}
        </View>
      ))}

      {/* Back Button */}
      <TouchableOpacity style={styles.backButton}>

        <Text style={styles.backText}>Back to Search</Text>
        <Image
          source={require("../../res/img/buttonarro.png")}
          style={styles.arrowIcon}
        />
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: "#fff",
    marginBottom: 40
  },
  heading: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 15,
  },
  section: {
    marginBottom: 15,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderColor: "#ddd",
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "500",
  },
  icon: {
    width: 20,
    height: 20,
    resizeMode: "contain",
  },
  content: {
    marginTop: 8,
    fontSize: 14,
    lineHeight: 20,
    color: "#555",
    textAlign: "justify",
  },
  backButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 25,
    padding: 12,
    paddingVertical: 15,
    backgroundColor: "#f0f0f0",
    borderRadius: 30,
    alignSelf: "flex-start",
    minWidth: 30,
    marginLeft: 90,
  },
  arrowIcon: {
    width: 18,
    height: 18,
    marginLeft: 8,
    resizeMode: "contain",
  },
  backText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
  },
});

export default Additionalinformation;

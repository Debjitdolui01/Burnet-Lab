import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";

export default function TabBar() {
  const [activeTab, setActiveTab] = useState("live");

  const tabs = [
    { id: "live", label: "Live Tracking", icon: "radio-button-on" },
    { id: "past", label: "Past Orders", icon: "time-outline" },
    { id: "invoices", label: "Invoices", icon: "receipt-outline" },
  ];

  return (
    <View style={styles.wrapper}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.container}
      >
        {tabs.map((tab) => (
          <TouchableOpacity
            key={tab.id}
            style={[styles.tab, activeTab === tab.id && styles.activeTab]}
            onPress={() => setActiveTab(tab.id)}
          >
            <Ionicons
              name={tab.icon as keyof typeof Ionicons.glyphMap}
              size={18}
              color={activeTab === tab.id ? "#F43F5E" : "#64748B"}
            />
            <Text style={[styles.label, activeTab === tab.id && styles.activeLabel]}>
              {tab.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    borderBottomWidth: 1,
    borderBottomColor: "#E2E8F0",
  },
  container: {
    paddingHorizontal: 16,
  },
  tab: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 2,
    borderBottomColor: "transparent",
  },
  activeTab: {
    borderBottomColor: "#F43F5E",
  },
  label: {
    fontSize: 14,
    fontWeight: "500",
    color: "#64748B",
  },
  activeLabel: {
    color: "#F43F5E",
  },
});

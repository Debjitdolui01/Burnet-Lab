import { ScrollView, TouchableOpacity, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function FilterButtons() {
  const filters = [
    { icon: "calendar-outline", label: "Date Range" },
    { icon: "filter-outline", label: "Filter Status" },
    { icon: "download-outline", label: "Export" },
  ];

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      {filters.map((filter, index) => (
        <TouchableOpacity key={index} style={styles.button}>
          <Ionicons name={filter.icon as keyof typeof Ionicons.glyphMap} size={16} color="#64748B" />
          <Text style={styles.label}>{filter.label}</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 12,
  },
  content: {
    paddingHorizontal: 16,
    gap: 8,
  },
  button: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 8,
    marginRight: 8,
  },
  label: {
    fontSize: 12,
    fontWeight: "500",
    color: "#64748B",
  },
});

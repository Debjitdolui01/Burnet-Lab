import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

type StatsCardProps = {
  title: string;
  value: string;
  badge?: string;
  badgeColor?: string;
  icon: keyof typeof Ionicons.glyphMap;
  highlighted?: boolean;
};

export default function StatsCard({
  title,
  value,
  badge,
  badgeColor = "#10B981",
  icon,
  highlighted,
}: StatsCardProps) {
  return (
    <View style={[styles.card, highlighted && styles.highlighted]}>
      <View style={styles.header}>
        <Text style={styles.title}>{title}</Text>
        <Ionicons name={icon} size={18} color={highlighted ? "#F43F5E" : "#94A3B8"} />
      </View>
      <Text style={styles.value}>{value}</Text>
      {badge && (
        <View style={[styles.badge, { backgroundColor: badgeColor }]}>
          <Text style={styles.badgeText}>{badge}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 160,
    backgroundColor: "#FFFFFF",
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    marginRight: 12,
  },
  highlighted: {
    borderLeftWidth: 4,
    borderLeftColor: "#F43F5E",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 8,
  },
  title: {
    fontSize: 12,
    fontWeight: "500",
    color: "#64748B",
  },
  value: {
    fontSize: 24,
    fontWeight: "700",
    color: "#0F172A",
    marginBottom: 4,
  },
  badge: {
    alignSelf: "flex-start",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: "700",
    color: "#FFFFFF",
  },
});

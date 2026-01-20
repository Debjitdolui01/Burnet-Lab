import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

type NavItem = {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  active?: boolean;
};

export default function BottomNav() {
  const navItems: NavItem[] = [
    { icon: "grid-outline", label: "Dashboard" },
    { icon: "cube-outline", label: "Inventory" },
    { icon: "cart-outline", label: "Orders", active: true },
    { icon: "people-outline", label: "Users" },
    { icon: "settings-outline", label: "Settings" },
  ];

  return (
    <View style={styles.container}>
      {navItems.map((item, index) => (
        <TouchableOpacity
          key={index}
          style={[styles.navItem, item.active && styles.activeItem]}
        >
          <Ionicons
            name={item.icon}
            size={24}
            color={item.active ? "#F43F5E" : "#94A3B8"}
          />
          <Text style={[styles.label, item.active && styles.activeLabel]}>
            {item.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderTopColor: "#E2E8F0",
    paddingVertical: 8,
    paddingBottom: 20,
  },
  navItem: {
    alignItems: "center",
    gap: 4,
    paddingVertical: 4,
    paddingHorizontal: 16,
  },
  activeItem: {
    backgroundColor: "#FFF1F2",
    borderRadius: 20,
  },
  label: {
    fontSize: 10,
    fontWeight: "500",
    color: "#94A3B8",
  },
  activeLabel: {
    color: "#F43F5E",
  },
});

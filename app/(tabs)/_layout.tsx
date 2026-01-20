import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { TouchableOpacity, View, Text, StyleSheet, StatusBar } from "react-native";

export default function TabsLayout() {
  const insets = useSafeAreaInsets();

  const HeaderLeft = ({ title, subtitle }: { title: string; subtitle?: string }) => (
    <View style={styles.headerLeft}>
      <TouchableOpacity style={styles.menuBtn}>
        <Ionicons name="menu" size={24} color="#64748B" />
      </TouchableOpacity>
      <View>
        <Text style={styles.headerTitle}>{title}</Text>
        {subtitle && <Text style={styles.headerSubtitle}>{subtitle}</Text>}
      </View>
    </View>
  );

  const HeaderRight = () => (
    <TouchableOpacity style={styles.notificationBtn}>
      <Ionicons name="notifications-outline" size={20} color="#64748B" />
    </TouchableOpacity>
  );

  return (
    <>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      <Tabs
        screenOptions={{
          tabBarActiveTintColor: "#F43F5E",
          tabBarInactiveTintColor: "#94A3B8",
          tabBarStyle: {
            backgroundColor: "#FFFFFF",
            borderTopWidth: 1,
            borderTopColor: "#E2E8F0",
            height: 60 + insets.bottom,
            paddingBottom: insets.bottom,
            paddingTop: 8,
          },
          tabBarLabelStyle: {
            fontSize: 10,
            fontWeight: "500",
          },
          tabBarItemStyle: {
            paddingVertical: 4,
          },
          headerStyle: {
            backgroundColor: "#FFFFFF",
            borderBottomWidth: 1,
            borderBottomColor: "#E2E8F0",
          },
          headerTitle: "",
          headerLeft: () => (
            <HeaderLeft title="Order Management" subtitle="Heal & Science" />
          ),
          headerRight: () => <HeaderRight />,
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: "Dashboard",
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="grid-outline" size={size} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="inventory"
          options={{
            title: "Inventory",
            headerLeft: () => <HeaderLeft title="Inventory Management" />,
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="cube-outline" size={size} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="orders"
          options={{
            title: "Orders",
            tabBarLabel: () => null,
            tabBarIcon: ({ color, focused }) => (
              <View
                style={{
                  alignItems: "center",
                  justifyContent: "center",
                  paddingTop: 6,
                }}
              >
                <Ionicons
                  name="cart-outline"
                  size={24}
                  color={focused ? "#F43F5E" : color}
                />
                <Text
                  style={[
                    styles.activeTabText,
                    { color: focused ? "#F43F5E" : color },
                  ]}
                >
                  Orders
                </Text>
              </View>
            ),
            tabBarItemStyle: {
              backgroundColor: "#FFF1F2",
              borderRadius: 40,
              marginHorizontal: 5,
              marginVertical: 0,
            },
          }}
        />

        <Tabs.Screen
          name="users"
          options={{
            title: "Users",
            headerLeft: () => <HeaderLeft title="User Management" />,
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="people-outline" size={size} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="settings"
          options={{
            title: "Settings",
            headerLeft: () => <HeaderLeft title="Settings" />,
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="settings-outline" size={size} color={color} />
            ),
          }}
        />
      </Tabs>
    </>
  );
}

const styles = StyleSheet.create({
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginLeft: 8,
  },
  menuBtn: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#0F172A",
    lineHeight: 22,
  },
  headerSubtitle: {
    fontSize: 12,
    color: "#64748B",
    marginTop: 2,
  },
  notificationBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#F1F5F9",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 16,
  },
 
  activeTabText: {
    fontSize: 10,
    fontWeight: "500",
  },
  tabLabel: {
    fontSize: 10,
    fontWeight: "500",
  },
});

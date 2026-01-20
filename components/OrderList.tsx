import { View, Text, StyleSheet } from "react-native";
import OrderCard from "./OrderCard";

export default function OrderList() {
  const orders = [
    {
      orderId: "#ORD-889",
      date: "Oct 24, 2023",
      customerName: "Sarah Jenkins",
      customerInitials: "SJ",
      items: "Ignatia Amara 30C (2pk) + 1 other",
      amount: "$45.50",
      status: "transit" as const,
    },
    {
      orderId: "#ORD-890",
      date: "Oct 24, 2023",
      customerName: "Michael Klein",
      customerInitials: "MK",
      items: "Arnica Montana 200CK",
      amount: "$12.99",
      status: "processing" as const,
    },
    {
      orderId: "#ORD-891",
      date: "Oct 23, 2023",
      customerName: "John Doe",
      customerInitials: "JD",
      items: "Nux Vomica 30C (Kit)",
      amount: "$89.00",
      status: "failed" as const,
    },
    {
      orderId: "#ORD-892",
      date: "Oct 23, 2023",
      customerName: "Emma Larson",
      customerInitials: "EL",
      items: "Belladonna 6C",
      amount: "$9.50",
      status: "delivered" as const,
    },
    {
      orderId: "#ORD-893",
      date: "Oct 22, 2023",
      customerName: "Robert Turner",
      customerInitials: "RT",
      items: "Rhus Tox 30C",
      amount: "$14.00",
      status: "delivered" as const,
    },
  ];

  return (
    <View style={styles.container}>
      {orders.map((order) => (
        <OrderCard key={order.orderId} {...order} />
      ))}
      <Text style={styles.footer}>Showing 1-5 of 24 orders</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  footer: {
    fontSize: 12,
    color: "#94A3B8",
    textAlign: "center",
    marginTop: 8,
  },
});

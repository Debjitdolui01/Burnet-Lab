import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

type OrderStatus = "transit" | "processing" | "failed" | "delivered";

type OrderCardProps = {
  orderId: string;
  date: string;
  customerName: string;
  customerInitials: string;
  items: string;
  amount: string;
  status: OrderStatus;
};

const statusConfig = {
  transit: { label: "In Transit", color: "#3B82F6", bg: "#DBEAFE" },
  processing: { label: "Processing", color: "#EAB308", bg: "#FEF3C7" },
  failed: { label: "Payment Failed", color: "#EF4444", bg: "#FEE2E2" },
  delivered: { label: "Delivered", color: "#10B981", bg: "#D1FAE5" },
};

export default function OrderCard({
  orderId,
  date,
  customerName,
  customerInitials,
  items,
  amount,
  status,
}: OrderCardProps) {
  const statusStyle = statusConfig[status];

  return (
    <View style={[styles.card, status === "failed" && styles.failedCard]}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Text style={styles.orderId}>{orderId}</Text>
          <Text style={styles.date}>{date}</Text>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: statusStyle.bg }]}>
          <View style={[styles.statusDot, { backgroundColor: statusStyle.color }]} />
          <Text style={[styles.statusText, { color: statusStyle.color }]}>
            {statusStyle.label}
          </Text>
        </View>
      </View>

      <View style={styles.customerRow}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{customerInitials}</Text>
        </View>
        <View style={styles.customerInfo}>
          <Text style={styles.customerName}>{customerName}</Text>
          <Text style={styles.items}>{items}</Text>
        </View>
        <Text style={styles.amount}>{amount}</Text>
      </View>

      <View style={styles.actions}>
        <TouchableOpacity style={styles.actionBtn}>
          <Ionicons name="eye-outline" size={20} color="#94A3B8" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionBtn}>
          <Ionicons name="document-text-outline" size={20} color="#94A3B8" />
        </TouchableOpacity>
        {status === "failed" ? (
          <TouchableOpacity style={styles.retryBtn}>
            <Text style={styles.retryText}>Retry Payment</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity style={styles.actionBtn}>
            <Ionicons name="car-outline" size={20} color={status === "transit" ? "#3B82F6" : "#94A3B8"} />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    padding: 16,
    marginBottom: 16,
  },
  failedCard: {
    borderColor: "#FCA5A5",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 12,
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  orderId: {
    fontSize: 14,
    fontWeight: "700",
    color: "#0F172A",
  },
  date: {
    fontSize: 10,
    color: "#64748B",
  },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 6,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  statusText: {
    fontSize: 10,
    fontWeight: "600",
  },
  customerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 12,
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#DBEAFE",
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#3B82F6",
  },
  customerInfo: {
    flex: 1,
  },
  customerName: {
    fontSize: 14,
    fontWeight: "500",
    color: "#0F172A",
  },
  items: {
    fontSize: 12,
    color: "#64748B",
    marginTop: 2,
  },
  amount: {
    fontSize: 14,
    fontWeight: "700",
    color: "#0F172A",
  },
  actions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "center",
    gap: 8,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: "#E2E8F0",
  },
  actionBtn: {
    padding: 6,
  },
  retryBtn: {
    backgroundColor: "#F43F5E",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  retryText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#FFFFFF",
  },
});

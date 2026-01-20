import { ScrollView, StyleSheet } from "react-native";
import StatsCard from "./StatsCard";

export default function StatsSection() {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <StatsCard
        title="Active Orders"
        value="24"
        badge="+2 today"
        badgeColor="#10B981"
        icon="bag-outline"
      />
      <StatsCard
        title="Needs Attention"
        value="3"
        badge="Action Required"
        badgeColor="#F43F5E"
        icon="warning-outline"
        highlighted
      />
      <StatsCard
        title="Revenue (Today)"
        value="$1,240.00"
        badge="+12%"
        badgeColor="#10B981"
        icon="card-outline"
      />
      <StatsCard
        title="Completed (Mo)"
        value="156"
        badge="+5%"
        badgeColor="#10B981"
        icon="checkmark-circle-outline"
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 16,
  },
  content: {
    paddingHorizontal: 16,
  },
});

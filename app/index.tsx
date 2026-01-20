import { StatusBar, ScrollView, StyleSheet } from "react-native";
import Header from "../components/Header";
import BottomNav from "../components/BottomNav";
import StatsSection from "../components/StatsSection";
import TabBar from "../components/TabBar";
import SearchBar from "../components/SearchBar";
import FilterButtons from "../components/FilterButtons";
import OrderList from "../components/OrderList";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  return (
    <SafeAreaView style={styles.container} edges={["top", "bottom"]}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#FFFFFF"
        translucent={true}
      />
      <Header
        title="Order Management"
        subtitle="Heal & Science"
        onMenuPress={() => console.log("Menu clicked")}
        onNotificationPress={() => console.log("Notification clicked")}
      />
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <StatsSection />
        <TabBar />
        <SearchBar />
        <FilterButtons />
        <OrderList />
      </ScrollView>

      <BottomNav />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F1F5F9",
  },
  content: {
    flex: 1,
    marginBottom: 38,
  },
});

import { ScrollView, StyleSheet, View } from "react-native";
import StatsSection from "../../components/StatsSection";
import TabBar from "../../components/TabBar";
import SearchBar from "../../components/SearchBar";
import FilterButtons from "../../components/FilterButtons";
import OrderList from "../../components/OrderList";

export default function Orders() {
  return (
    <View style={styles.wrapper}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <StatsSection />
        <TabBar />
        <SearchBar />
        <FilterButtons />
        <OrderList />
        <View style={styles.spacer} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: "#F1F5F9",
  },
  container: {
    flex: 1,
  },
  spacer: {
    height: 20,
  },
});

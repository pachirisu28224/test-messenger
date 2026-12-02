import { View, Text, StyleSheet } from "react-native";
import { Colors } from "@/constants/colors";

export default function CalendarScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>일정</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.neutral[0],
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: Colors.neutral[600],
  },
});

import { View, Text, Image, StyleSheet } from "react-native";
import { Colors } from "@/constants/colors";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Image
        source={require("../../../assets/brand/logo.png")}
        style={styles.logo}
        resizeMode="contain"
      />

      <Text style={styles.title}>Messenger Tester</Text>

      <Text style={styles.version}>Version 0.1</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.neutral[0],
    gap: 16,
  },
  logo: {
    width: 250,
    height: 60,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: Colors.primary[500],
  },
  version: {
    fontSize: 14,
    color: Colors.neutral[300],
  },
});

import { View, Text, StyleSheet, Alert } from "react-native";

import ScreenContainer from "@/components/ui/ScreenContainer";
import Button from "@/components/ui/Button";

import { Colors } from "@/constants/colors";
import { useAuthStore } from "@/stores/authStore";

export default function MoreScreen() {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  function handleLogout() {
    Alert.alert("로그아웃", "로그아웃 하시겠습니까?", [
      {
        text: "취소",
        style: "cancel",
      },
      {
        text: "로그아웃",
        style: "destructive",
        onPress: logout,
      },
    ]);
  }

  return (
    <ScreenContainer edges={["top", "left", "right"]}>
      <View style={styles.header}>
        <Text style={styles.title}>더보기</Text>
      </View>

      <View style={styles.profileContainer}>
        <Text style={styles.name}>{user?.name ?? "사용자"}</Text>

        <Text style={styles.email}>{user?.email}</Text>
      </View>

      <View style={styles.buttonContainer}>
        <Button title="로그아웃" variant="outline" onPress={handleLogout} />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingTop: 16,
    paddingBottom: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: Colors.neutral[600],
  },
  profileContainer: {
    backgroundColor: Colors.neutral[50],
    borderRadius: 16,
    padding: 24,
    gap: 8,
  },
  name: {
    fontSize: 20,
    fontWeight: "700",
    color: Colors.neutral[600],
  },
  email: {
    fontSize: 14,
    color: Colors.neutral[300],
  },
  buttonContainer: {
    marginTop: 24,
  },
});

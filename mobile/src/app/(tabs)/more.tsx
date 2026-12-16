import { View, Text, StyleSheet, Alert } from "react-native";

import ScreenContainer from "@/components/ui/ScreenContainer";
import Button from "@/components/ui/Button";

import { Colors } from "@/constants/colors";
import { Spacing, LayoutSpacing } from "@/constants/spacing";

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
    <ScreenContainer variant="default" edges={["top", "left", "right"]}>
      {/* 화면 헤더 */}
      <View style={styles.header}>
        <Text style={styles.title} accessibilityRole="header">
          더보기
        </Text>
      </View>

      {/* 사용자 프로필 */}
      <View style={styles.profileContainer}>
        <Text style={styles.name}>{user?.name ?? "사용자"}</Text>

        <Text style={styles.email}>{user?.email}</Text>
      </View>

      {/* 로그아웃 버튼 */}
      <View style={styles.buttonContainer}>
        <Button title="로그아웃" variant="outline" onPress={handleLogout} />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingTop: Spacing.md,
    paddingBottom: LayoutSpacing.sectionGap,
  },

  title: {
    fontSize: 24,
    fontWeight: "700",
    color: Colors.neutral[600],
  },

  profileContainer: {
    backgroundColor: Colors.neutral[50],
    borderRadius: 16,
    padding: LayoutSpacing.cardPadding,
    gap: LayoutSpacing.itemGap,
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
    marginTop: LayoutSpacing.sectionGap,
  },
});

// 로고, 역할 선택, 자녀 선택, 학원 선택 통합 헤더

import { View, StyleSheet } from "react-native";

import BrandLogo from "@/components/ui/BrandLogo";
import RoleSelector from "@/components/ui/RoleSelector";
import ChildSelector from "@/components/ui/ChildSelector";
import AcademySelector from "@/components/ui/AcademySelector";

import { Colors } from "@/constants/colors";
import { Spacing, LayoutSpacing } from "@/constants/spacing";

import { useAuthStore } from "@/stores/authStore";

import { useServiceContextStore } from "@/stores/serviceContextStore";

export default function ServiceContextHeader() {
  const user = useAuthStore((state) => state.user);

  const contextUserId = useServiceContextStore((state) => state.userId);

  const activeRole = useServiceContextStore((state) => state.activeRole);

  if (!user || contextUserId !== user.id) {
    return null;
  }

  return (
    <View style={styles.container}>
      {/* 로고 및 역할 선택 */}
      <View style={styles.topRow}>
        <BrandLogo width={120} height={40} />

        <RoleSelector />
      </View>

      {/* 자녀 및 학원 선택 */}
      {activeRole && (
        <View style={styles.selectorRow}>
          {activeRole === "parent" && <ChildSelector />}

          <AcademySelector />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.neutral[0],
    borderBottomWidth: 1,
    borderBottomColor: Colors.neutral[75],
  },

  topRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: LayoutSpacing.headerHorizontal,
    paddingVertical: Spacing.sm,
    gap: LayoutSpacing.itemGap,
  },

  selectorRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: LayoutSpacing.headerHorizontal,
    paddingBottom: Spacing.md,
    gap: LayoutSpacing.itemGap,
  },
});

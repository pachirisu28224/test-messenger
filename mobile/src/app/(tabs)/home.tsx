import { View, Text, ScrollView, StyleSheet } from "react-native";

import { Ionicons } from "@expo/vector-icons";

import { SafeAreaView } from "react-native-safe-area-context";

import ServiceContextHeader from "@/components/ui/ServiceContextHeader";

import { Colors } from "@/constants/colors";
import { Spacing, LayoutSpacing } from "@/constants/spacing";

import { useAuthStore } from "@/stores/authStore";
import { useAcademyStore } from "@/stores/academyStore";
import { useChildStore } from "@/stores/childStore";

import { useServiceContextStore } from "@/stores/serviceContextStore";

export default function HomeScreen() {
  const user = useAuthStore((state) => state.user);

  const academyStore = useAcademyStore();
  const childStore = useChildStore();

  const { userId, activeRole, activeAcademyId, activeChildId } =
    useServiceContextStore();

  if (!user || userId !== user.id) {
    return null;
  }

  const activeAcademy = activeAcademyId
    ? academyStore.getAcademyById(activeAcademyId)
    : undefined;

  const activeChild = activeChildId
    ? childStore.getChildById(user.id, activeChildId)
    : undefined;

  const hasAcademy = Boolean(
    activeAcademy && activeAcademy.status === "active",
  );

  const needsChild = activeRole === "parent" && !activeChild;

  const hasContext = hasAcademy && Boolean(activeRole) && !needsChild;

  let contentTitle = "";

  if (activeRole === "admin") {
    contentTitle = "학원 운영 현황";
  } else if (activeRole === "teacher") {
    contentTitle = "오늘의 수업";
  } else if (activeRole === "parent") {
    contentTitle = `${activeChild?.name ?? "자녀"}의 학원 생활`;
  }

  return (
    <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
      <ServiceContextHeader />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* 인사말 */}
        <View style={styles.greeting}>
          <Text style={styles.greetingTitle}>{user.name ?? "사용자"}님,</Text>

          <Text style={styles.greetingTitle}>안녕하세요!</Text>

          <Text style={styles.greetingDescription}>
            오늘도 CONNEPT와 함께하세요.
          </Text>
        </View>

        {/* 역할별 홈 콘텐츠 */}
        {hasContext ? (
          <View style={styles.card}>
            {/* 카드 제목 및 학원 정보 */}
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>{contentTitle}</Text>

              <Text style={styles.cardDescription}>{activeAcademy?.name}</Text>
            </View>

            {/* 홈 콘텐츠 영역 */}
            <View style={styles.placeholder}>
              <Ionicons
                name="grid-outline"
                size={32}
                color={Colors.primary[300]}
              />

              <Text style={styles.placeholderText}>홈 콘텐츠 준비 중</Text>
            </View>
          </View>
        ) : (
          <View style={styles.emptyCard}>
            <View style={styles.emptyIcon}>
              <Ionicons
                name={needsChild ? "person-add-outline" : "business-outline"}
                size={32}
                color={Colors.primary[500]}
              />
            </View>

            <Text style={styles.emptyTitle}>
              {!activeRole
                ? "이용 유형을 확인해 주세요"
                : needsChild
                  ? "등록된 자녀가 없어요"
                  : activeRole === "parent"
                    ? "연결된 학원이 없어요"
                    : "소속된 학원이 없어요"}
            </Text>

            <Text style={styles.emptyDescription}>
              {!activeRole
                ? "이용 유형 설정 후 서비스를 이용할 수 있어요."
                : needsChild
                  ? "자녀 등록 후 학원에 연결할 수 있어요."
                  : "학원 연결 및 승인 후 서비스를 이용할 수 있어요."}
            </Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.neutral[50],
  },

  content: {
    padding: LayoutSpacing.screenHorizontal,
    gap: LayoutSpacing.sectionGap,
  },

  greeting: {
    paddingVertical: Spacing.sm,
  },

  greetingTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: Colors.neutral[600],
    lineHeight: 34,
  },

  greetingDescription: {
    marginTop: LayoutSpacing.itemGap,
    fontSize: 14,
    color: Colors.neutral[300],
  },

  card: {
    backgroundColor: Colors.neutral[0],
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.neutral[100],
    padding: LayoutSpacing.cardPadding,
    gap: LayoutSpacing.sectionGap,
  },

  cardHeader: {
    gap: LayoutSpacing.itemGap,
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: Colors.neutral[600],
  },

  cardDescription: {
    fontSize: 14,
    color: Colors.neutral[300],
  },

  placeholder: {
    minHeight: 120,
    backgroundColor: Colors.primary[50],
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    gap: LayoutSpacing.iconGap,
  },

  placeholderText: {
    fontSize: 14,
    color: Colors.neutral[300],
  },

  emptyCard: {
    backgroundColor: Colors.neutral[0],
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.neutral[100],
    paddingHorizontal: LayoutSpacing.cardPadding,
    paddingVertical: Spacing.xl,
    alignItems: "center",
    gap: LayoutSpacing.itemGap,
  },

  emptyIcon: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: Colors.primary[50],
    alignItems: "center",
    justifyContent: "center",
  },

  emptyTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: Colors.neutral[600],
    textAlign: "center",
  },

  emptyDescription: {
    fontSize: 14,
    lineHeight: 22,
    color: Colors.neutral[300],
    textAlign: "center",
  },
});

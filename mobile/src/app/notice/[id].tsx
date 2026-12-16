import { useEffect } from "react";

import { View, Text, Pressable, ScrollView, StyleSheet } from "react-native";

import { useLocalSearchParams, useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

import { Colors } from "@/constants/colors";
import { Spacing, LayoutSpacing, TouchTarget } from "@/constants/spacing";

import { useMessengerStore } from "@/stores/messengerStore";

import type { NoticeCategory } from "@/types/messenger";

// 공지사항 카테고리
const categoryLabels: Record<NoticeCategory, string> = {
  general: "일반",
  class: "수업",
  schedule: "일정",
  payment: "수강료",
};

// 작성 날짜 변환
function formatDate(value: string): string {
  const date = new Date(value);

  return date.toLocaleString("ko-KR", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
}

export default function NoticeDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  // Store에서 현재 공지사항 조회
  const notice = useMessengerStore((state) =>
    state.notices.find((notice) => notice.id === id),
  );

  // 공지사항 읽음 처리 함수
  const markNoticeAsRead = useMessengerStore((state) => state.markNoticeAsRead);

  // 공지사항 진입 시 읽음 처리
  useEffect(() => {
    if (id) {
      markNoticeAsRead(id);
    }
  }, [id, markNoticeAsRead]);

  return (
    <SafeAreaView style={styles.container}>
      {/* 상단 헤더 */}
      <View style={styles.header}>
        <Pressable
          style={styles.backButton}
          onPress={() => router.back()}
          accessibilityRole="button"
          accessibilityLabel="뒤로가기"
        >
          <Ionicons name="chevron-back" size={26} color={Colors.neutral[600]} />
        </Pressable>

        <Text style={styles.headerTitle} accessibilityRole="header">
          공지사항
        </Text>
      </View>

      {notice ? (
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
        >
          {/* 공지사항 정보 */}
          <View style={styles.noticeHeader}>
            <View style={styles.badgeRow}>
              {/* 카테고리 */}
              <View style={styles.categoryBadge}>
                <Text style={styles.categoryText}>
                  {categoryLabels[notice.category]}
                </Text>
              </View>

              {/* 중요 공지 표시 */}
              {notice.isImportant && (
                <View style={styles.importantBadge}>
                  <Ionicons name="pin" size={16} color={Colors.primary[500]} />

                  <Text style={styles.importantText}>중요</Text>
                </View>
              )}
            </View>

            {/* 제목 */}
            <Text style={styles.title} accessibilityRole="header">
              {notice.title}
            </Text>

            {/* 작성자 및 작성 날짜 */}
            <View style={styles.metadata}>
              <Text style={styles.author}>{notice.authorName}</Text>

              <Text style={styles.date}>{formatDate(notice.createdAt)}</Text>
            </View>
          </View>

          {/* 공지사항 본문 */}
          <View style={styles.contentContainer}>
            <Text style={styles.content}>{notice.content}</Text>
          </View>
        </ScrollView>
      ) : (
        <View style={styles.emptyContainer}>
          <Ionicons
            name="document-text-outline"
            size={48}
            color={Colors.neutral[200]}
          />

          <Text style={styles.emptyText}>공지사항을 찾을 수 없습니다.</Text>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.neutral[0],
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: LayoutSpacing.headerHorizontal,
    paddingVertical: Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: Colors.neutral[75],
    gap: LayoutSpacing.itemGap,
  },

  backButton: {
    minWidth: TouchTarget.minSize,
    minHeight: TouchTarget.minSize,
    justifyContent: "center",
    alignItems: "center",
    flexShrink: 0,
  },

  headerTitle: {
    flex: 1,
    fontSize: 18,
    fontWeight: "600",
    color: Colors.neutral[600],
  },

  scrollView: {
    flex: 1,
  },

  scrollContent: {
    flexGrow: 1,
  },

  noticeHeader: {
    paddingHorizontal: LayoutSpacing.screenHorizontal,
    paddingVertical: Spacing.lg,
    gap: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.neutral[75],
  },

  badgeRow: {
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "wrap",
    gap: LayoutSpacing.itemGap,
  },

  categoryBadge: {
    backgroundColor: Colors.primary[100],
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: 6,
  },

  categoryText: {
    fontSize: 13,
    fontWeight: "600",
    color: Colors.primary[500],
  },

  importantBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: LayoutSpacing.iconGap,
  },

  importantText: {
    fontSize: 13,
    fontWeight: "600",
    color: Colors.primary[500],
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    lineHeight: 34,
    color: Colors.neutral[600],
  },

  metadata: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: LayoutSpacing.itemGap,
  },

  author: {
    fontSize: 14,
    color: Colors.neutral[300],
  },

  date: {
    fontSize: 12,
    color: Colors.neutral[300],
  },

  contentContainer: {
    paddingHorizontal: LayoutSpacing.screenHorizontal,
    paddingVertical: LayoutSpacing.sectionGap,
  },

  content: {
    fontSize: 16,
    lineHeight: 28,
    color: Colors.neutral[600],
  },

  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: LayoutSpacing.screenHorizontal,
    paddingVertical: LayoutSpacing.emptyStateVertical,
    gap: LayoutSpacing.itemGap,
  },

  emptyText: {
    fontSize: 16,
    color: Colors.neutral[300],
    textAlign: "center",
  },
});

import { View, Text, Pressable, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Colors } from "@/constants/colors";
import type { Notice, NoticeCategory } from "@/types/messenger";

interface NoticeItemProps {
  notice: Notice;
  onPress: () => void;
}

const categoryLabels: Record<NoticeCategory, string> = {
  general: "일반",
  class: "수업",
  schedule: "일정",
  payment: "수강료",
};

function formatDate(value: string): string {
  const date = new Date(value);
  return `${date.getMonth() + 1}/${date.getDate()}`;
}

export default function NoticeItem({ notice, onPress }: NoticeItemProps) {
  return (
    <Pressable style={styles.container} onPress={onPress}>
      {/* 카테고리 및 중요 공지 표시 */}
      <View style={styles.topRow}>
        <View style={styles.categoryBadge}>
          <Text style={styles.categoryText}>
            {categoryLabels[notice.category]}
          </Text>
        </View>

        {notice.isImportant && (
          <View style={styles.important}>
            <Ionicons name="pin" size={14} color={Colors.primary[500]} />
            <Text style={styles.importantText}>중요</Text>
          </View>
        )}

        <View style={styles.spacer} />

        {!notice.isRead && <View style={styles.unreadDot} />}
      </View>

      {/* 공지사항 제목 */}
      <Text
        style={[styles.title, !notice.isRead && styles.unreadTitle]}
        numberOfLines={2}
      >
        {notice.title}
      </Text>

      {/* 작성자 및 작성일 */}
      <View style={styles.bottomRow}>
        <Text style={styles.metadata}>{notice.authorName}</Text>

        <Text style={styles.metadata}>{formatDate(notice.createdAt)}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    gap: 10,
    backgroundColor: Colors.neutral[0],
    borderBottomWidth: 1,
    borderBottomColor: Colors.neutral[75],
  },

  topRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  categoryBadge: {
    backgroundColor: Colors.primary[100],
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },

  categoryText: {
    fontSize: 12,
    fontWeight: "500",
    color: Colors.primary[500],
  },

  important: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },

  importantText: {
    fontSize: 12,
    color: Colors.primary[500],
    fontWeight: "600",
  },

  spacer: {
    flex: 1,
  },

  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.primary[500],
  },

  title: {
    fontSize: 16,
    fontWeight: "400",
    color: Colors.neutral[600],
  },

  unreadTitle: {
    fontWeight: "600",
  },

  bottomRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  metadata: {
    fontSize: 12,
    color: Colors.neutral[300],
  },
});

import { View, Text, StyleSheet } from "react-native";

import { Ionicons } from "@expo/vector-icons";

import { Colors } from "@/constants/colors";
import { Spacing, LayoutSpacing } from "@/constants/spacing";

import type { Message } from "@/types/messenger";

interface MessageBubbleProps {
  message: Message;
  senderName: string;
  isMine: boolean;
}

function formatTime(value: string): string {
  const date = new Date(value);

  return date.toLocaleTimeString("ko-KR", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
}

export default function MessageBubble({
  message,
  senderName,
  isMine,
}: MessageBubbleProps) {
  return (
    <View style={[styles.container, isMine && styles.myContainer]}>
      {/* 상대방 프로필 */}
      {!isMine && (
        <View style={styles.avatar}>
          <Ionicons name="person" size={20} color={Colors.primary[500]} />
        </View>
      )}

      <View style={[styles.content, isMine && styles.myContent]}>
        {/* 상대방 이름 */}
        {!isMine && <Text style={styles.senderName}>{senderName}</Text>}

        {/* 메시지 말풍선 및 전송 시간 */}
        <View style={[styles.messageRow, isMine && styles.myMessageRow]}>
          <View style={[styles.bubble, isMine && styles.myBubble]}>
            <Text style={[styles.messageText, isMine && styles.myMessageText]}>
              {message.content}
            </Text>
          </View>

          <Text style={styles.time}>{formatTime(message.createdAt)}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: LayoutSpacing.itemGap,
    marginBottom: Spacing.md,
  },

  myContainer: {
    justifyContent: "flex-end",
  },

  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.primary[50],
    justifyContent: "center",
    alignItems: "center",
    flexShrink: 0,
  },

  content: {
    maxWidth: "85%",
    minWidth: 0,
    flexShrink: 1,
    gap: LayoutSpacing.textGap,
  },

  myContent: {
    alignItems: "flex-end",
  },

  senderName: {
    fontSize: 12,
    color: Colors.neutral[300],
  },

  messageRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: LayoutSpacing.itemGap,
  },

  myMessageRow: {
    flexDirection: "row-reverse",
  },

  bubble: {
    flexShrink: 1,
    minWidth: 0,
    backgroundColor: Colors.neutral[75],
    paddingHorizontal: LayoutSpacing.messageBubbleHorizontal,
    paddingVertical: LayoutSpacing.messageBubbleVertical,
    borderRadius: 12,
  },

  myBubble: {
    backgroundColor: Colors.primary[100],
  },

  messageText: {
    fontSize: 16,
    lineHeight: 24,
    color: Colors.neutral[600],
  },

  myMessageText: {
    color: Colors.neutral[600],
  },

  time: {
    fontSize: 10,
    color: Colors.neutral[300],
    flexShrink: 0,
  },
});

import { View, Text, Pressable, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Colors } from "@/constants/colors";
import type { ChatRoom } from "@/types/messenger";

interface ChatRoomItemProps {
  room: ChatRoom;
  onPress: () => void;
}

function formatTime(value: string): string {
  const date = new Date(value);
  const today = new Date();

  const yesterday = new Date(today);
  yesterday.setDate(today.getDate() - 1);

  if (date.toDateString() === today.toDateString()) {
    return date.toLocaleTimeString("ko-KR", {
      hour: "numeric",
      minute: "2-digit",
    });
  }

  if (date.toDateString() === yesterday.toDateString()) {
    return "어제";
  }

  return `${date.getMonth() + 1}/${date.getDate()}`;
}

export default function ChatRoomItem({ room, onPress }: ChatRoomItemProps) {
  return (
    <Pressable style={styles.container} onPress={onPress}>
      {/* 프로필 아이콘 */}
      <View style={styles.avatar}>
        <Ionicons
          name={room.type === "group" ? "people" : "person"}
          size={24}
          color={Colors.primary[500]}
        />
      </View>

      {/* 채팅방 이름 및 최근 메시지 */}
      <View style={styles.content}>
        <Text style={styles.name} numberOfLines={1}>
          {room.name}
        </Text>

        <Text style={styles.message} numberOfLines={1}>
          {room.lastMessage}
        </Text>
      </View>

      {/* 최근 메시지 시간 및 읽지 않은 메시지 수 */}
      <View style={styles.metadata}>
        <Text style={styles.time}>{formatTime(room.lastMessageAt)}</Text>

        {room.unreadCount > 0 && (
          <View style={styles.unreadBadge}>
            <Text style={styles.unreadText}>
              {room.unreadCount > 99 ? "99+" : room.unreadCount}
            </Text>
          </View>
        )}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 16,
    gap: 12,
    backgroundColor: Colors.neutral[0],
    borderBottomWidth: 1,
    borderBottomColor: Colors.neutral[75],
  },

  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.primary[50],
    justifyContent: "center",
    alignItems: "center",
  },

  content: {
    flex: 1,
    gap: 6,
  },

  name: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.neutral[600],
  },

  message: {
    fontSize: 14,
    color: Colors.neutral[300],
  },

  metadata: {
    alignItems: "flex-end",
    gap: 8,
  },

  time: {
    fontSize: 11,
    color: Colors.neutral[200],
  },

  unreadBadge: {
    minWidth: 20,
    height: 20,
    paddingHorizontal: 5,
    borderRadius: 10,
    backgroundColor: Colors.primary[500],
    justifyContent: "center",
    alignItems: "center",
  },

  unreadText: {
    fontSize: 11,
    fontWeight: "600",
    color: Colors.neutral[0],
  },
});

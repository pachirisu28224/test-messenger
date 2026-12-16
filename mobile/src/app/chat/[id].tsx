import { useRef, useEffect, useMemo } from "react";

import {
  View,
  Text,
  Pressable,
  FlatList,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from "react-native";

import { useLocalSearchParams, useRouter } from "expo-router";

import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

import { Colors } from "@/constants/colors";
import { Spacing, LayoutSpacing, TouchTarget } from "@/constants/spacing";

import { currentUser } from "@/mocks/messenger";
import { useMessengerStore } from "@/stores/messengerStore";

import type { Message } from "@/types/messenger";

import MessageBubble from "@/components/messenger/MessageBubble";
import MessageInput from "@/components/messenger/MessageInput";

export default function ChatRoomScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  const listRef = useRef<FlatList<Message>>(null);

  // Store에서 현재 채팅방 조회
  const room = useMessengerStore((state) =>
    state.chatRooms.find((room) => room.id === id),
  );

  // Store에서 전체 메시지 조회
  const allMessages = useMessengerStore((state) => state.messages);

  // 채팅방 읽음 처리 함수
  const markChatAsRead = useMessengerStore((state) => state.markChatAsRead);

  // 메시지 전송 함수
  const sendMessage = useMessengerStore((state) => state.sendMessage);

  // 현재 채팅방의 메시지만 추출
  const messages = useMemo(() => {
    return allMessages
      .filter((message) => message.chatRoomId === id)
      .sort(
        (a, b) =>
          new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
      );
  }, [allMessages, id]);

  // 채팅방 진입 시 읽음 처리
  useEffect(() => {
    if (id) {
      markChatAsRead(id);
    }
  }, [id, markChatAsRead]);

  // 메시지 전송
  function handleSend(content: string) {
    if (!room || !content.trim()) return;

    sendMessage(room.id, content);
  }

  // 존재하지 않는 채팅방
  if (!room) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <Pressable
            style={styles.backButton}
            onPress={() => router.back()}
            accessibilityRole="button"
            accessibilityLabel="뒤로가기"
          >
            <Ionicons
              name="chevron-back"
              size={26}
              color={Colors.neutral[600]}
            />
          </Pressable>
        </View>

        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>채팅방을 찾을 수 없습니다.</Text>
        </View>
      </SafeAreaView>
    );
  }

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

        <View style={styles.headerContent}>
          <Text style={styles.title} numberOfLines={1}>
            {room.name}
          </Text>

          <Text style={styles.participantCount}>
            참여자 {room.participants.length}명
          </Text>
        </View>
      </View>

      {/* 키보드 대응 영역 */}
      <KeyboardAvoidingView
        style={styles.keyboardContainer}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={0}
      >
        {/* 메시지 목록 */}
        <FlatList
          ref={listRef}
          data={messages}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.messageList}
          keyboardShouldPersistTaps="handled"
          onContentSizeChange={() => {
            listRef.current?.scrollToEnd({
              animated: true,
            });
          }}
          onLayout={() => {
            listRef.current?.scrollToEnd({
              animated: false,
            });
          }}
          renderItem={({ item, index }) => {
            const sender = room.participants.find(
              (participant) => participant.id === item.senderId,
            );

            const date = new Date(item.createdAt);

            const showDate =
              index === 0 ||
              date.toDateString() !==
                new Date(messages[index - 1].createdAt).toDateString();

            return (
              <View>
                {showDate && (
                  <View style={styles.dateContainer}>
                    <Text style={styles.dateText}>
                      {date.toLocaleDateString("ko-KR", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </Text>
                  </View>
                )}

                <MessageBubble
                  message={item}
                  senderName={sender?.name ?? "알 수 없는 사용자"}
                  isMine={item.senderId === currentUser.id}
                />
              </View>
            );
          }}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>아직 메시지가 없습니다.</Text>
            </View>
          }
          style={styles.list}
        />

        {/* 메시지 입력창 */}
        <MessageInput onSend={handleSend} />
      </KeyboardAvoidingView>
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
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },

  headerContent: {
    flex: 1,
    minWidth: 0,
    gap: LayoutSpacing.textGap,
  },

  title: {
    fontSize: 18,
    fontWeight: "600",
    color: Colors.neutral[600],
  },

  participantCount: {
    fontSize: 12,
    color: Colors.neutral[300],
  },

  keyboardContainer: {
    flex: 1,
  },

  list: {
    flex: 1,
  },

  messageList: {
    paddingHorizontal: LayoutSpacing.screenHorizontal,
    paddingVertical: Spacing.md,
  },

  dateContainer: {
    alignItems: "center",
    marginBottom: LayoutSpacing.sectionGap,
  },

  dateText: {
    fontSize: 12,
    color: Colors.neutral[300],
    backgroundColor: Colors.neutral[75],
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: 12,
  },

  emptyContainer: {
    padding: Spacing.lg,
    alignItems: "center",
    justifyContent: "center",
  },

  emptyText: {
    fontSize: 14,
    color: Colors.neutral[300],
    textAlign: "center",
  },
});

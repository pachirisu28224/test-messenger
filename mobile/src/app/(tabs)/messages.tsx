import { useState, useMemo } from "react";

import {
  View,
  Text,
  Pressable,
  FlatList,
  StyleSheet,
  Keyboard,
} from "react-native";

import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

import { Colors } from "@/constants/colors";
import { Spacing, LayoutSpacing, TouchTarget } from "@/constants/spacing";

import { useMessengerStore } from "@/stores/messengerStore";

import ChatRoomItem from "@/components/messenger/ChatRoomItem";
import NoticeItem from "@/components/messenger/NoticeItem";
import SearchBar from "@/components/ui/SearchBar";
import EmptyState from "@/components/ui/EmptyState";

import NoticeCategoryFilter, {
  type NoticeFilterCategory,
} from "@/components/messenger/NoticeCategoryFilter";

type MessageTab = "chat" | "notice";

export default function MessagesScreen() {
  const [activeTab, setActiveTab] = useState<MessageTab>("chat");

  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const [searchQuery, setSearchQuery] = useState("");

  const [selectedCategory, setSelectedCategory] =
    useState<NoticeFilterCategory>("all");

  const [unreadOnly, setUnreadOnly] = useState(false);

  const router = useRouter();

  // Store 데이터 조회
  const chatRooms = useMessengerStore((state) => state.chatRooms);

  const notices = useMessengerStore((state) => state.notices);

  const messages = useMessengerStore((state) => state.messages);

  // 채팅방 및 메시지 검색
  const filteredChatRooms = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    if (!query) return chatRooms;

    return chatRooms.filter((room) => {
      const matchesName = room.name.toLowerCase().includes(query);

      const matchesLastMessage = room.lastMessage.toLowerCase().includes(query);

      const matchesHistory = messages.some(
        (message) =>
          message.chatRoomId === room.id &&
          message.content.toLowerCase().includes(query),
      );

      return matchesName || matchesLastMessage || matchesHistory;
    });
  }, [chatRooms, messages, searchQuery]);

  // 공지사항 검색, 필터링 및 정렬
  const filteredNotices = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return notices
      .filter((notice) => {
        // 카테고리 일치 여부
        const matchesCategory =
          selectedCategory === "all" || notice.category === selectedCategory;

        // 검색어 일치 여부
        const matchesTitle = notice.title.toLowerCase().includes(query);

        const matchesContent = notice.content.toLowerCase().includes(query);

        const matchesAuthor = notice.authorName.toLowerCase().includes(query);

        const matchesSearch =
          !query || matchesTitle || matchesContent || matchesAuthor;

        // 읽음 상태 필터링
        const matchesUnread = !unreadOnly || !notice.isRead;

        return matchesCategory && matchesSearch && matchesUnread;
      })
      .sort((a, b) => {
        // 읽지 않은 공지사항 우선 정렬
        if (a.isRead !== b.isRead) {
          return a.isRead ? 1 : -1;
        }

        // 등록 날짜 기준 최신순 정렬
        return (
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
      });
  }, [notices, searchQuery, selectedCategory, unreadOnly]);

  // 실제 검색 중인지 확인
  const isSearching = isSearchOpen && searchQuery.trim().length > 0;

  // 공지사항 필터 활성화 여부
  const isNoticeFiltered = selectedCategory !== "all" || unreadOnly;

  // 현재 탭의 검색 결과 개수
  const resultCount =
    activeTab === "chat" ? filteredChatRooms.length : filteredNotices.length;

  // 검색창 열기 및 닫기
  function handleSearchToggle() {
    if (isSearchOpen) {
      setIsSearchOpen(false);
      setSearchQuery("");
      Keyboard.dismiss();
    } else {
      setIsSearchOpen(true);
    }
  }

  // 채팅 / 공지 탭 전환
  function handleTabChange(tab: MessageTab) {
    if (tab === activeTab) return;

    setActiveTab(tab);
    setSearchQuery("");
  }

  // 공지사항 필터 초기화
  function handleResetFilters() {
    setSelectedCategory("all");
    setUnreadOnly(false);
  }

  return (
    <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
      {/* 상단 헤더 */}
      <View style={styles.header}>
        <Text style={styles.title}>메시지</Text>

        <Pressable
          style={styles.searchButton}
          onPress={handleSearchToggle}
          accessibilityRole="button"
          accessibilityLabel={isSearchOpen ? "검색 닫기" : "검색 열기"}
          accessibilityState={{
            expanded: isSearchOpen,
          }}
        >
          <Ionicons
            name={isSearchOpen ? "close" : "search-outline"}
            size={26}
            color={Colors.neutral[600]}
          />
        </Pressable>
      </View>

      {/* 검색창 */}
      {isSearchOpen && (
        <View style={styles.searchContainer}>
          <SearchBar
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder={
              activeTab === "chat" ? "채팅방 및 메시지 검색" : "공지사항 검색"
            }
            autoFocus={true}
          />
        </View>
      )}

      {/* 채팅 / 공지 탭 */}
      <View style={styles.tabContainer}>
        <Pressable
          style={[styles.tab, activeTab === "chat" && styles.activeTab]}
          onPress={() => handleTabChange("chat")}
          accessibilityRole="tab"
          accessibilityState={{
            selected: activeTab === "chat",
          }}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === "chat" && styles.activeTabText,
            ]}
          >
            채팅
          </Text>
        </Pressable>

        <Pressable
          style={[styles.tab, activeTab === "notice" && styles.activeTab]}
          onPress={() => handleTabChange("notice")}
          accessibilityRole="tab"
          accessibilityState={{
            selected: activeTab === "notice",
          }}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === "notice" && styles.activeTabText,
            ]}
          >
            공지
          </Text>
        </Pressable>
      </View>

      {/* 공지사항 필터 */}
      {activeTab === "notice" && (
        <View style={styles.noticeFilterContainer}>
          {/* 카테고리 필터 */}
          <NoticeCategoryFilter
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
          />

          <View style={styles.filterActionRow}>
            {/* 읽지 않은 공지사항 필터 */}
            <Pressable
              style={styles.unreadFilter}
              onPress={() => setUnreadOnly((prev) => !prev)}
              accessibilityRole="checkbox"
              accessibilityState={{
                checked: unreadOnly,
              }}
            >
              <Ionicons
                name={unreadOnly ? "checkbox" : "square-outline"}
                size={22}
                color={unreadOnly ? Colors.primary[500] : Colors.neutral[200]}
              />

              <Text
                style={[
                  styles.unreadFilterText,
                  unreadOnly && styles.unreadFilterActiveText,
                ]}
              >
                읽지 않음만 보기
              </Text>
            </Pressable>

            {/* 필터 초기화 버튼 */}
            {isNoticeFiltered && (
              <Pressable
                style={styles.resetButton}
                onPress={handleResetFilters}
                accessibilityRole="button"
                accessibilityLabel="필터 초기화"
              >
                <Ionicons
                  name="refresh-outline"
                  size={16}
                  color={Colors.primary[500]}
                />

                <Text style={styles.resetButtonText}>초기화</Text>
              </Pressable>
            )}
          </View>
        </View>
      )}

      {/* 검색 결과 개수 */}
      {isSearching && (
        <View style={styles.resultContainer}>
          <Text style={styles.resultText}>검색 결과 {resultCount}개</Text>
        </View>
      )}

      {/* 채팅 / 공지 목록 */}
      {activeTab === "chat" ? (
        <FlatList
          key="chat-list"
          data={filteredChatRooms}
          keyExtractor={(item) => item.id}
          keyboardShouldPersistTaps="handled"
          renderItem={({ item }) => (
            <ChatRoomItem
              room={item}
              onPress={() =>
                router.push({
                  pathname: "/chat/[id]",
                  params: { id: item.id },
                })
              }
            />
          )}
          ListEmptyComponent={
            <EmptyState
              icon={isSearching ? "search-outline" : "chatbubble-outline"}
              title={
                isSearching
                  ? "검색 결과가 없습니다."
                  : "아직 채팅방이 없습니다."
              }
              description={
                isSearching ? "다른 검색어를 입력해 주세요." : undefined
              }
            />
          }
          contentContainerStyle={styles.listContent}
          style={styles.list}
        />
      ) : (
        <FlatList
          key="notice-list"
          data={filteredNotices}
          keyExtractor={(item) => item.id}
          keyboardShouldPersistTaps="handled"
          renderItem={({ item }) => (
            <NoticeItem
              notice={item}
              onPress={() =>
                router.push({
                  pathname: "/notice/[id]",
                  params: { id: item.id },
                })
              }
            />
          )}
          ListEmptyComponent={
            <EmptyState
              icon={isSearching ? "search-outline" : "document-text-outline"}
              title={
                isSearching
                  ? "검색 결과가 없습니다."
                  : unreadOnly && selectedCategory === "all"
                    ? "읽지 않은 공지사항이 없습니다."
                    : isNoticeFiltered
                      ? "조건에 맞는 공지사항이 없습니다."
                      : "아직 공지사항이 없습니다."
              }
              description={
                isSearching ? "다른 검색어를 입력해 주세요." : undefined
              }
            />
          }
          contentContainerStyle={styles.listContent}
          style={styles.list}
        />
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
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: LayoutSpacing.headerHorizontal,
    paddingVertical: Spacing.sm,
    gap: LayoutSpacing.itemGap,
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: Colors.neutral[600],
  },

  searchButton: {
    minWidth: TouchTarget.minSize,
    minHeight: TouchTarget.minSize,
    alignItems: "center",
    justifyContent: "center",
  },

  searchContainer: {
    paddingHorizontal: LayoutSpacing.screenHorizontal,
    paddingBottom: Spacing.sm,
  },

  tabContainer: {
    flexDirection: "row",
  },

  tab: {
    flex: 1,
    minWidth: TouchTarget.minSize,
    minHeight: TouchTarget.minSize,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: Spacing.sm,
    borderBottomWidth: 3,
    borderBottomColor: Colors.neutral[75],
  },

  activeTab: {
    borderBottomColor: Colors.primary[500],
  },

  tabText: {
    fontSize: 16,
    fontWeight: "500",
    color: Colors.neutral[300],
  },

  activeTabText: {
    color: Colors.primary[500],
    fontWeight: "600",
  },

  noticeFilterContainer: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.neutral[75],
  },

  filterActionRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: LayoutSpacing.screenHorizontal,
    paddingBottom: Spacing.sm,
    gap: LayoutSpacing.itemGap,
    flexWrap: "wrap",
  },

  unreadFilter: {
    flexDirection: "row",
    alignItems: "center",
    minWidth: TouchTarget.minSize,
    minHeight: TouchTarget.minSize,
    gap: LayoutSpacing.iconGap,
  },

  unreadFilterText: {
    fontSize: 14,
    color: Colors.neutral[300],
  },

  unreadFilterActiveText: {
    color: Colors.primary[500],
    fontWeight: "600",
  },

  resetButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    minWidth: TouchTarget.minSize,
    minHeight: TouchTarget.minSize,
    gap: LayoutSpacing.iconGap,
  },

  resetButtonText: {
    fontSize: 13,
    fontWeight: "500",
    color: Colors.primary[500],
  },

  resultContainer: {
    paddingHorizontal: LayoutSpacing.screenHorizontal,
    paddingVertical: Spacing.sm,
  },

  resultText: {
    fontSize: 13,
    color: Colors.neutral[300],
  },

  list: {
    flex: 1,
  },

  listContent: {
    flexGrow: 1,
  },
});

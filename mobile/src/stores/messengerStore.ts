import { create } from "zustand";

import type { ChatRoom, Message, Notice } from "@/types/messenger";

import {
  currentUser,
  mockChatRooms,
  mockMessages,
  mockNotices,
} from "@/mocks/messenger";

// Store 타입 정의
interface MessengerState {
  // 데이터
  chatRooms: ChatRoom[];
  messages: Message[];
  notices: Notice[];

  // 상태 변경 함수
  markChatAsRead: (chatRoomId: string) => void;
  markNoticeAsRead: (noticeId: string) => void;
  sendMessage: (chatRoomId: string, content: string) => void;
}

let messageSequence = 0;

export const useMessengerStore = create<MessengerState>((set) => ({
  // 초기 데이터
  chatRooms: mockChatRooms,
  messages: mockMessages,
  notices: mockNotices,

  // 채팅방 읽음 처리
  markChatAsRead: (chatRoomId) =>
    set((state) => ({
      chatRooms: state.chatRooms.map((room) =>
        room.id === chatRoomId ? { ...room, unreadCount: 0 } : room,
      ),
    })),

  // 공지사항 읽음 처리
  markNoticeAsRead: (noticeId) =>
    set((state) => ({
      notices: state.notices.map((notice) =>
        notice.id === noticeId ? { ...notice, isRead: true } : notice,
      ),
    })),

  // 메시지 전송
  sendMessage: (chatRoomId, content) => {
    const trimmedContent = content.trim();

    if (!trimmedContent) return;

    const newMessage: Message = {
      id: `local-${Date.now()}-${messageSequence++}`,
      chatRoomId,
      senderId: currentUser.id,
      content: trimmedContent,
      createdAt: new Date().toISOString(),
    };

    set((state) => {
      const room = state.chatRooms.find((room) => room.id === chatRoomId);

      if (!room) return state;

      return {
        // 메시지 배열에 새 메시지 추가
        messages: [...state.messages, newMessage],

        // 채팅 목록의 최근 메시지 갱신
        chatRooms: state.chatRooms
          .map((room) =>
            room.id === chatRoomId
              ? {
                  ...room,
                  lastMessage: newMessage.content,
                  lastMessageAt: newMessage.createdAt,
                  unreadCount: 0,
                }
              : room,
          )
          .sort(
            (a, b) =>
              new Date(b.lastMessageAt).getTime() -
              new Date(a.lastMessageAt).getTime(),
          ),
      };
    });
  },
}));

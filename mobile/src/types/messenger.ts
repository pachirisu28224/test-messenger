// 사용자 역할
import type { UserRole } from "./user";

export type { UserRole } from "./user";

// 채팅 참여자
export interface Participant {
  id: string;
  name: string;
  role: UserRole;
  profileImage?: string;
}

// 채팅방
export interface ChatRoom {
  id: string;
  name: string;
  type: "direct" | "group";
  participants: Participant[];
  lastMessage: string;
  lastMessageAt: string;
  unreadCount: number;
  profileImage?: string;
}

// 개별 채팅 메시지
export interface Message {
  id: string;
  chatRoomId: string;
  senderId: string;
  content: string;
  createdAt: string;
}

// 공지사항 카테고리
export type NoticeCategory = "general" | "class" | "schedule" | "payment";

// 공지사항
export interface Notice {
  id: string;
  title: string;
  content: string;
  authorName: string;
  category: NoticeCategory;
  createdAt: string;
  isRead: boolean;
  isImportant: boolean;
}

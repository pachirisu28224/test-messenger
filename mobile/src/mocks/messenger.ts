import type { Participant, ChatRoom, Message, Notice } from "@/types/messenger";

// 현재 로그인한 사용자 (임시)
export const currentUser: Participant = {
  id: "student-1",
  name: "김학생",
  role: "student",
};

// 영어 담당 선생님
const teacher: Participant = {
  id: "teacher-1",
  name: "영어 담당 선생님",
  role: "teacher",
};

// 학원 관리자
const admin: Participant = {
  id: "admin-1",
  name: "학원 상담실",
  role: "admin",
};

// 채팅방 목록
export const mockChatRooms: ChatRoom[] = [
  {
    id: "chat-1",
    name: "영어 담당 선생님",
    type: "direct",
    participants: [currentUser, teacher],
    lastMessage: "오늘 수업 자료 보내드립니다.",
    lastMessageAt: "2026-12-01T15:20:00+09:00",
    unreadCount: 2,
  },
  {
    id: "chat-2",
    name: "고2 영어 A반",
    type: "group",
    participants: [currentUser, teacher, admin],
    lastMessage: "다음 수업 때 교재 챙겨주세요.",
    lastMessageAt: "2026-12-01T13:15:00+09:00",
    unreadCount: 1,
  },
  {
    id: "chat-3",
    name: "학원 상담실",
    type: "direct",
    participants: [currentUser, admin],
    lastMessage: "네, 확인했습니다.",
    lastMessageAt: "2026-11-30T17:00:00+09:00",
    unreadCount: 0,
  },
];

// 채팅방 내부 메시지
export const mockMessages: Message[] = [
  {
    id: "message-1",
    chatRoomId: "chat-1",
    senderId: "teacher-1",
    content: "안녕하세요!",
    createdAt: "2026-12-01T15:00:00+09:00",
  },
  {
    id: "message-2",
    chatRoomId: "chat-1",
    senderId: "student-1",
    content: "안녕하세요 선생님!",
    createdAt: "2026-12-01T15:05:00+09:00",
  },
  {
    id: "message-3",
    chatRoomId: "chat-1",
    senderId: "teacher-1",
    content: "오늘 과제도 확인해 주세요.",
    createdAt: "2026-12-01T15:19:00+09:00",
  },
  {
    id: "message-4",
    chatRoomId: "chat-1",
    senderId: "teacher-1",
    content: "오늘 수업 자료 보내드립니다.",
    createdAt: "2026-12-01T15:20:00+09:00",
  },
  {
    id: "message-5",
    chatRoomId: "chat-2",
    senderId: "teacher-1",
    content: "다음 수업 때 교재 챙겨주세요.",
    createdAt: "2026-12-01T13:15:00+09:00",
  },
  {
    id: "message-6",
    chatRoomId: "chat-3",
    senderId: "admin-1",
    content: "네, 확인했습니다.",
    createdAt: "2026-11-30T17:00:00+09:00",
  },
];

// 공지사항 목록
export const mockNotices: Notice[] = [
  {
    id: "notice-1",
    title: "12월 학원 운영 일정 안내",
    content: "12월 학원 운영 일정 및 휴원일을 안내드립니다.",
    authorName: "학원 관리자",
    category: "schedule",
    createdAt: "2026-12-01T10:00:00+09:00",
    isRead: false,
    isImportant: true,
  },
  {
    id: "notice-2",
    title: "기말고사 대비 보강 수업 안내",
    content: "기말고사 대비 보강 수업이 진행될 예정입니다.",
    authorName: "영어 담당 선생님",
    category: "class",
    createdAt: "2026-11-30T14:00:00+09:00",
    isRead: false,
    isImportant: false,
  },
  {
    id: "notice-3",
    title: "12월 수강료 납부 안내",
    content: "12월 수강료 납부 일정을 확인해 주세요.",
    authorName: "학원 관리자",
    category: "payment",
    createdAt: "2026-11-28T09:00:00+09:00",
    isRead: true,
    isImportant: false,
  },
  {
    id: "notice-4",
    title: "학원 앱 이용 안내",
    content: "학원 앱을 통해 채팅과 공지사항을 확인할 수 있습니다.",
    authorName: "학원 관리자",
    category: "general",
    createdAt: "2026-11-25T09:00:00+09:00",
    isRead: true,
    isImportant: false,
  },
];

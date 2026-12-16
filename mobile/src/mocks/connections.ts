import type { ChildAcademyConnection } from "@/types/connection";

export const mockConnections: ChildAcademyConnection[] = [
  // 김민준 - 영어학원 승인 완료
  {
    id: "connection-001",
    parentUserId: "user-003",
    childId: "child-001",
    academyId: "academy-001",
    studentId: "student-001",
    status: "approved",
    requestedAt: "2026-12-02T09:00:00Z",
    approvedAt: "2026-12-02T10:00:00Z",
    approvedBy: "user-001",
    updatedAt: "2026-12-02T10:00:00Z",
  },

  // 김민준 - 수학학원 승인 완료
  {
    id: "connection-002",
    parentUserId: "user-003",
    childId: "child-001",
    academyId: "academy-002",
    studentId: "student-002",
    status: "approved",
    requestedAt: "2026-12-03T09:00:00Z",
    approvedAt: "2026-12-03T10:00:00Z",
    approvedBy: "user-001",
    updatedAt: "2026-12-03T10:00:00Z",
  },

  // 김서연 - 영어학원 승인 완료
  {
    id: "connection-003",
    parentUserId: "user-003",
    childId: "child-002",
    academyId: "academy-001",
    studentId: "student-003",
    status: "approved",
    requestedAt: "2026-12-04T09:00:00Z",
    approvedAt: "2026-12-04T10:00:00Z",
    approvedBy: "user-001",
    updatedAt: "2026-12-04T10:00:00Z",
  },

  // 김서연 - 종합학원 승인 대기
  {
    id: "connection-004",
    parentUserId: "user-003",
    childId: "child-002",
    academyId: "academy-003",
    status: "pending",
    requestedAt: "2026-12-10T09:00:00Z",
    updatedAt: "2026-12-10T09:00:00Z",
  },

  // 김서연 - 수학학원 연결 거절
  {
    id: "connection-005",
    parentUserId: "user-003",
    childId: "child-002",
    academyId: "academy-002",
    status: "rejected",
    requestedAt: "2026-12-05T09:00:00Z",
    rejectedAt: "2026-12-05T10:00:00Z",
    rejectionReason: "등록된 학생 정보를 확인할 수 없습니다.",
    updatedAt: "2026-12-05T10:00:00Z",
  },

  // 최지우 - 수학학원 승인 완료
  {
    id: "connection-006",
    parentUserId: "user-004",
    childId: "child-003",
    academyId: "academy-002",
    studentId: "student-004",
    status: "approved",
    requestedAt: "2026-12-06T09:00:00Z",
    approvedAt: "2026-12-06T10:00:00Z",
    approvedBy: "user-001",
    updatedAt: "2026-12-06T10:00:00Z",
  },

  // 김민준 - 종합학원 연결 요청 취소
  {
    id: "connection-007",
    parentUserId: "user-003",
    childId: "child-001",
    academyId: "academy-003",
    status: "cancelled",
    requestedAt: "2026-12-07T09:00:00Z",
    cancelledAt: "2026-12-07T10:00:00Z",
    updatedAt: "2026-12-07T10:00:00Z",
  },

  // 김민준 - 과학학원 기존 연결 해제
  {
    id: "connection-008",
    parentUserId: "user-003",
    childId: "child-001",
    academyId: "academy-004",
    studentId: "student-005",
    status: "disconnected",
    requestedAt: "2026-12-01T09:00:00Z",
    approvedAt: "2026-12-01T10:00:00Z",
    disconnectedAt: "2026-12-08T09:00:00Z",
    updatedAt: "2026-12-08T09:00:00Z",
  },
];

import type { Academy, AcademyMembership } from "@/types/academy";

import type { Permission } from "@/types/user";

// 학원 목록
export const mockAcademies: Academy[] = [
  {
    id: "academy-001",
    name: "CONNEPT 영어학원",
    status: "active",
    createdAt: "2026-12-01T09:00:00Z",
  },
  {
    id: "academy-002",
    name: "CONNEPT 수학학원",
    status: "active",
    createdAt: "2026-12-01T09:00:00Z",
  },
  {
    id: "academy-003",
    name: "CONNEPT 종합학원",
    status: "active",
    createdAt: "2026-12-01T09:00:00Z",
  },
  {
    id: "academy-004",
    name: "CONNEPT 과학학원",
    status: "inactive",
    createdAt: "2026-12-01T09:00:00Z",
  },
];

// 학원장 기본 테스트 권한
const adminPermissions: Permission[] = [
  "academy:manage",
  "academy:code:manage",
  "teacher:invite",
  "teacher:approve",
  "parent:approve",
  "student:read",
  "attendance:read",
  "assignment:read",
  "assignment:write",
  "progress:read",
  "progress:write",
  "grade:read",
  "grade:write",
  "notice:read",
  "notice:write",
  "chat:read",
  "chat:write",
  "schedule:read",
  "schedule:write",
  "payment:read",
  "payment:manage",
];

// 선생님 기본 테스트 권한
const teacherPermissions: Permission[] = [
  "student:read",
  "attendance:read",
  "assignment:read",
  "assignment:write",
  "progress:read",
  "progress:write",
  "grade:read",
  "grade:write",
  "notice:read",
  "chat:read",
  "chat:write",
  "schedule:read",
];

// 학원 소속 관계
export const mockAcademyMemberships: AcademyMembership[] = [
  // 제니퍼원장 - 영어학원
  {
    id: "membership-001",
    userId: "user-001",
    academyId: "academy-001",
    role: "admin",
    status: "approved",
    permissions: [...adminPermissions],
    createdAt: "2026-12-01T09:00:00Z",
    approvedAt: "2026-12-01T10:00:00Z",
  },

  // 제니퍼원장 - 수학학원
  {
    id: "membership-002",
    userId: "user-001",
    academyId: "academy-002",
    role: "admin",
    status: "approved",
    permissions: [...adminPermissions],
    createdAt: "2026-12-01T09:00:00Z",
    approvedAt: "2026-12-01T10:00:00Z",
  },

  // David 선생님 - 영어학원
  {
    id: "membership-003",
    userId: "user-002",
    academyId: "academy-001",
    role: "teacher",
    status: "approved",
    permissions: [...teacherPermissions, "notice:write"],
    createdAt: "2026-12-02T09:00:00Z",
    approvedAt: "2026-12-02T10:00:00Z",
  },

  // David 선생님 - 수학학원
  {
    id: "membership-004",
    userId: "user-002",
    academyId: "academy-002",
    role: "teacher",
    status: "approved",
    permissions: [...teacherPermissions],
    createdAt: "2026-12-03T09:00:00Z",
    approvedAt: "2026-12-03T10:00:00Z",
  },

  // David 선생님 - 종합학원 승인 대기
  {
    id: "membership-005",
    userId: "user-002",
    academyId: "academy-003",
    role: "teacher",
    status: "pending",
    permissions: [],
    createdAt: "2026-12-10T09:00:00Z",
  },

  // 김사용자 - 영어학원 선생님
  {
    id: "membership-006",
    userId: "user-004",
    academyId: "academy-001",
    role: "teacher",
    status: "approved",
    permissions: [...teacherPermissions],
    createdAt: "2026-12-04T09:00:00Z",
    approvedAt: "2026-12-04T10:00:00Z",
  },

  // 김사용자 - 종합학원 학원장
  {
    id: "membership-007",
    userId: "user-004",
    academyId: "academy-003",
    role: "admin",
    status: "approved",
    permissions: [...adminPermissions],
    createdAt: "2026-12-04T09:00:00Z",
    approvedAt: "2026-12-04T10:00:00Z",
  },
];

import type { ChildProfile } from "@/types/child";

export const mockChildren: ChildProfile[] = [
  // 김학부모 - 첫째 자녀
  {
    id: "child-001",
    parentUserId: "user-003",
    name: "김민준",
    birthDate: "2009-05-12",
    schoolLevel: "high",
    grade: 2,
    createdAt: "2026-12-01T09:00:00Z",
    updatedAt: "2026-12-01T09:00:00Z",
  },

  // 김학부모 - 둘째 자녀
  {
    id: "child-002",
    parentUserId: "user-003",
    name: "김서연",
    birthDate: "2013-03-21",
    schoolLevel: "middle",
    grade: 1,
    createdAt: "2026-12-01T09:00:00Z",
    updatedAt: "2026-12-01T09:00:00Z",
  },

  // 최사용자 - 자녀
  {
    id: "child-003",
    parentUserId: "user-004",
    name: "최지우",
    birthDate: "2010-08-15",
    schoolLevel: "high",
    grade: 1,
    createdAt: "2026-12-04T09:00:00Z",
    updatedAt: "2026-12-04T09:00:00Z",
  },

  // 김학부모 - 학원에 연결되지 않은 자녀
  {
    id: "child-004",
    parentUserId: "user-003",
    name: "김하준",
    schoolLevel: "elementary",
    grade: 3,
    createdAt: "2026-12-12T09:00:00Z",
    updatedAt: "2026-12-12T09:00:00Z",
  },
];

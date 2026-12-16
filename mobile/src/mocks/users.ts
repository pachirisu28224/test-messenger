import type { AuthUser } from "@/types/auth";

export const mockUsers: AuthUser[] = [
  {
    id: "user-001",
    name: "제니퍼원장",
    email: "admin@example.com",
    phone: "01000000001",
    onboardingRole: "admin",
  },
  {
    id: "user-002",
    name: "David 선생님",
    email: "teacher@example.com",
    phone: "01000000002",
    onboardingRole: "teacher",
  },
  {
    id: "user-003",
    name: "학부모1",
    email: "parent@example.com",
    phone: "01000000003",
    onboardingRole: "parent",
  },
  {
    id: "user-004",
    name: "김사용자",
    email: "multi@example.com",
    phone: "01000000004",
    onboardingRole: "teacher",
  },
  {
    id: "user-005",
    name: "신규사용자",
    email: "new@example.com",
    phone: "01000000005",
    onboardingRole: "parent",
  },
];

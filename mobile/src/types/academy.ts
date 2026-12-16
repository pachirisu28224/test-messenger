import type { AcademyRole, Permission } from "./user";

// 학원 운영 상태
export type AcademyStatus = "active" | "inactive";

// 학원 소속 및 승인 상태
export type MembershipStatus =
  | "pending"
  | "approved"
  | "rejected"
  | "cancelled"
  | "disconnected";

// 학원 기본 정보
export interface Academy {
  id: string;
  name: string;
  address?: string;
  phone?: string;
  logoUrl?: string;
  status: AcademyStatus;
  createdAt: string;
}

// 사용자와 학원의 소속 관계
export interface AcademyMembership {
  id: string;
  userId: string;
  academyId: string;
  role: AcademyRole;
  status: MembershipStatus;
  permissions: Permission[];
  createdAt: string;
  approvedAt?: string;
}

import { create } from "zustand";

import type { Academy, AcademyMembership } from "@/types/academy";

import type { AcademyRole, Permission } from "@/types/user";

import { mockAcademies, mockAcademyMemberships } from "@/mocks/academies";

interface AcademyState {
  academies: Academy[];
  memberships: AcademyMembership[];

  getAcademyById: (academyId: string) => Academy | undefined;

  getUserMemberships: (userId: string) => AcademyMembership[];

  getApprovedMemberships: (
    userId: string,
    role?: AcademyRole,
  ) => AcademyMembership[];

  getUserAcademies: (userId: string, role?: AcademyRole) => Academy[];

  hasPermission: (
    userId: string,
    academyId: string,
    role: AcademyRole,
    permission: Permission,
  ) => boolean;
}

export const useAcademyStore = create<AcademyState>((set, get) => ({
  academies: [...mockAcademies],
  memberships: [...mockAcademyMemberships],

  // 학원 ID로 학원 조회
  getAcademyById: (academyId) => {
    return get().academies.find((academy) => academy.id === academyId);
  },

  // 사용자의 전체 학원 소속 조회
  getUserMemberships: (userId) => {
    return get().memberships.filter(
      (membership) => membership.userId === userId,
    );
  },

  // 승인된 학원 소속 조회
  getApprovedMemberships: (userId, role) => {
    return get().memberships.filter((membership) => {
      const academy = get().getAcademyById(membership.academyId);

      return (
        membership.userId === userId &&
        membership.status === "approved" &&
        academy?.status === "active" &&
        (!role || membership.role === role)
      );
    });
  },

  // 사용자가 이용할 수 있는 학원 목록 조회
  getUserAcademies: (userId, role) => {
    const memberships = get().getApprovedMemberships(userId, role);

    const academyIds = new Set(
      memberships.map((membership) => membership.academyId),
    );

    return get().academies.filter((academy) => academyIds.has(academy.id));
  },

  // 특정 학원에서 사용자의 권한 확인
  hasPermission: (userId, academyId, role, permission) => {
    return get()
      .getApprovedMemberships(userId, role)
      .some(
        (membership) =>
          membership.academyId === academyId &&
          membership.permissions.includes(permission),
      );
  },
}));

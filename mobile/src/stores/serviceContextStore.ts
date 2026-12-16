import { create } from "zustand";

import type { AuthUser } from "@/types/auth";
import type { ActiveRole } from "@/types/user";

import { useAuthStore } from "@/stores/authStore";
import { useAcademyStore } from "@/stores/academyStore";
import { useChildStore } from "@/stores/childStore";

interface ContextSelection {
  activeAcademyId: string | null;
  activeChildId: string | null;
}

interface ServiceContextState extends ContextSelection {
  userId: string | null;

  availableRoles: ActiveRole[];
  activeRole: ActiveRole | null;

  initializeContext: (user: AuthUser) => void;

  setActiveRole: (role: ActiveRole) => boolean;

  setActiveAcademy: (academyId: string) => boolean;

  setActiveChild: (childId: string) => boolean;

  resetContext: () => void;
}

// 사용자가 이용할 수 있는 역할 조회
function getAvailableRoles(user: AuthUser): ActiveRole[] {
  const academyStore = useAcademyStore.getState();
  const childStore = useChildStore.getState();

  const roles = new Set<ActiveRole>();

  // 회원가입 시 선택한 역할
  if (user.onboardingRole) {
    roles.add(user.onboardingRole);
  }

  // 승인된 학원 소속을 기준으로 역할 추가
  const memberships = academyStore.getApprovedMemberships(user.id);

  memberships.forEach((membership) => {
    roles.add(membership.role);
  });

  // 등록된 자녀가 있으면 학부모 역할 추가
  const children = childStore.getUserChildren(user.id);

  if (children.length > 0) {
    roles.add("parent");
  }

  return Array.from(roles);
}

// 역할별 초기 학원 및 자녀 선택
function getDefaultSelection(
  userId: string,
  role: ActiveRole | null,
): ContextSelection {
  const academyStore = useAcademyStore.getState();
  const childStore = useChildStore.getState();

  // 학원장 또는 선생님
  if (role === "admin" || role === "teacher") {
    const academies = academyStore.getUserAcademies(userId, role);

    return {
      activeAcademyId: academies[0]?.id ?? null,
      activeChildId: null,
    };
  }

  // 학부모
  if (role === "parent") {
    const children = childStore.getUserChildren(userId);

    const firstChild = children[0];

    if (!firstChild) {
      return {
        activeAcademyId: null,
        activeChildId: null,
      };
    }

    const connections = childStore.getApprovedConnections(
      userId,
      firstChild.id,
    );

    return {
      activeAcademyId: connections[0]?.academyId ?? null,

      activeChildId: firstChild.id,
    };
  }

  return {
    activeAcademyId: null,
    activeChildId: null,
  };
}

export const useServiceContextStore = create<ServiceContextState>(
  (set, get) => ({
    userId: null,

    availableRoles: [],
    activeRole: null,

    activeAcademyId: null,
    activeChildId: null,

    // 로그인한 사용자 기준으로 Context 초기화
    initializeContext: (user) => {
      const availableRoles = getAvailableRoles(user);

      const activeRole = user.onboardingRole ?? availableRoles[0] ?? null;

      const selection = getDefaultSelection(user.id, activeRole);

      set({
        userId: user.id,
        availableRoles,
        activeRole,
        ...selection,
      });
    },

    // 현재 이용 역할 변경
    setActiveRole: (role) => {
      const { userId, activeRole } = get();

      const user = useAuthStore.getState().user;

      if (!userId || !user || user.id !== userId) {
        return false;
      }

      const availableRoles = getAvailableRoles(user);

      if (!availableRoles.includes(role)) {
        return false;
      }

      if (activeRole === role) {
        return true;
      }

      const selection = getDefaultSelection(userId, role);

      set({
        availableRoles,
        activeRole: role,
        ...selection,
      });

      return true;
    },

    // 현재 이용 학원 변경
    setActiveAcademy: (academyId) => {
      const { userId, activeRole, activeChildId } = get();

      const user = useAuthStore.getState().user;

      if (!userId || !activeRole || user?.id !== userId) {
        return false;
      }

      const academyStore = useAcademyStore.getState();

      const childStore = useChildStore.getState();

      // 학원장 또는 선생님
      if (activeRole === "admin" || activeRole === "teacher") {
        const academies = academyStore.getUserAcademies(userId, activeRole);

        const isAvailable = academies.some(
          (academy) => academy.id === academyId,
        );

        if (!isAvailable) {
          return false;
        }
      }

      // 학부모
      if (activeRole === "parent") {
        if (!activeChildId) {
          return false;
        }

        const connections = childStore.getApprovedConnections(
          userId,
          activeChildId,
        );

        const isAvailable = connections.some(
          (connection) => connection.academyId === academyId,
        );

        if (!isAvailable) {
          return false;
        }
      }

      set({
        activeAcademyId: academyId,
      });

      return true;
    },

    // 현재 조회할 자녀 변경
    setActiveChild: (childId) => {
      const { userId, activeRole } = get();

      const user = useAuthStore.getState().user;

      if (!userId || user?.id !== userId || activeRole !== "parent") {
        return false;
      }

      const childStore = useChildStore.getState();

      const child = childStore.getChildById(userId, childId);

      if (!child) {
        return false;
      }

      if (get().activeChildId === childId) {
        return true;
      }

      const connections = childStore.getApprovedConnections(userId, childId);

      set({
        activeChildId: childId,

        activeAcademyId: connections[0]?.academyId ?? null,
      });

      return true;
    },

    // 로그아웃 시 Context 초기화
    resetContext: () => {
      set({
        userId: null,

        availableRoles: [],
        activeRole: null,

        activeAcademyId: null,
        activeChildId: null,
      });
    },
  }),
);

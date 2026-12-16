import { create } from "zustand";

import type { ChildProfile } from "@/types/child";

import type {
  ChildAcademyConnection,
  ConnectionDisplayStatus,
} from "@/types/connection";

import { mockChildren } from "@/mocks/children";
import { mockConnections } from "@/mocks/connections";

import { useAcademyStore } from "@/stores/academyStore";

interface ChildState {
  children: ChildProfile[];
  connections: ChildAcademyConnection[];

  getChildById: (
    parentUserId: string,
    childId: string,
  ) => ChildProfile | undefined;

  getUserChildren: (parentUserId: string) => ChildProfile[];

  getChildConnections: (
    parentUserId: string,
    childId: string,
  ) => ChildAcademyConnection[];

  getApprovedConnections: (
    parentUserId: string,
    childId: string,
  ) => ChildAcademyConnection[];

  getConnectionStatus: (
    parentUserId: string,
    childId: string,
    academyId: string,
  ) => ConnectionDisplayStatus;
}

export const useChildStore = create<ChildState>((_set, get) => ({
  children: [...mockChildren],
  connections: [...mockConnections],

  // 특정 자녀 프로필 조회
  getChildById: (parentUserId, childId) => {
    return get().children.find(
      (child) => child.id === childId && child.parentUserId === parentUserId,
    );
  },

  // 학부모가 등록한 전체 자녀 조회
  getUserChildren: (parentUserId) => {
    return get().children.filter(
      (child) => child.parentUserId === parentUserId,
    );
  },

  // 특정 자녀의 전체 학원 연결 조회
  getChildConnections: (parentUserId, childId) => {
    const child = get().getChildById(parentUserId, childId);

    if (!child) {
      return [];
    }

    return get().connections.filter(
      (connection) =>
        connection.parentUserId === parentUserId &&
        connection.childId === childId,
    );
  },

  // 실제 이용 가능한 학원 연결 조회
  getApprovedConnections: (parentUserId, childId) => {
    const connections = get().getChildConnections(parentUserId, childId);

    return connections.filter((connection) => {
      const academy = useAcademyStore
        .getState()
        .getAcademyById(connection.academyId);

      return (
        connection.status === "approved" &&
        Boolean(connection.studentId?.trim()) &&
        academy?.status === "active" &&
        get().getConnectionStatus(
          parentUserId,
          childId,
          connection.academyId,
        ) === "approved"
      );
    });
  },

  // 특정 자녀와 학원의 연결 상태 조회
  getConnectionStatus: (parentUserId, childId, academyId) => {
    const connections = get()
      .getChildConnections(parentUserId, childId)
      .filter((connection) => connection.academyId === academyId)
      .sort(
        (a, b) =>
          new Date(b.requestedAt).getTime() - new Date(a.requestedAt).getTime(),
      );

    return connections[0]?.status ?? "unconnected";
  },
}));

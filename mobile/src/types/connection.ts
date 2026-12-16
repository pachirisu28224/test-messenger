// 실제 학원 연결 요청의 상태
export type ConnectionStatus =
  | "pending"
  | "approved"
  | "rejected"
  | "cancelled"
  | "disconnected";

// 화면에서 표시하는 학원 연결 상태
export type ConnectionDisplayStatus = "unconnected" | ConnectionStatus;

// 자녀와 학원 사이의 연결 관계
export interface ChildAcademyConnection {
  id: string;
  parentUserId: string;
  childId: string;
  academyId: string;
  studentId?: string;

  status: ConnectionStatus;

  requestedAt: string;
  approvedAt?: string;
  approvedBy?: string;

  rejectedAt?: string;
  rejectionReason?: string;

  cancelledAt?: string;
  disconnectedAt?: string;

  updatedAt: string;
}

// 학원 연결 요청에 필요한 입력 정보
export interface ConnectionRequestInput {
  childId: string;
  academyCode: string;
}

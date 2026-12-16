// 서비스에서 지원하는 전체 사용자 유형
export type UserRole = "admin" | "teacher" | "parent" | "student";

// 회원가입 시 선택하는 최초 이용 목적
export type OnboardingRole = Exclude<UserRole, "student">;

// 현재 앱에서 이용 중인 사용자 유형
export type ActiveRole = OnboardingRole;

// 학원 운영 및 근무에 따른 소속 역할
export type AcademyRole = Extract<UserRole, "admin" | "teacher">;

// 서비스 내 기능별 권한
export type Permission =
  | "academy:manage"
  | "academy:code:manage"
  | "teacher:invite"
  | "teacher:approve"
  | "parent:approve"
  | "student:read"
  | "attendance:read"
  | "assignment:read"
  | "assignment:write"
  | "progress:read"
  | "progress:write"
  | "grade:read"
  | "grade:write"
  | "notice:read"
  | "notice:write"
  | "chat:read"
  | "chat:write"
  | "schedule:read"
  | "schedule:write"
  | "payment:read"
  | "payment:manage"
  | "child:manage"
  | "connection:request";

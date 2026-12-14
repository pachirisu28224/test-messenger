export type OnboardingRole = "parent" | "teacher" | "admin";

// 임시 로그인 사용자 정보
export interface AuthUser {
  id: string;
  name: string | null;
  email: string;
  phone: string | null;
  onboardingRole: OnboardingRole | null;
}

// 로그인 입력 정보
export interface LoginInput {
  email: string;
  password: string;
}

// 회원가입 임시 정보
export interface SignUpDraft {
  name: string;
  email: string;
  phone: string;
}

// 회원가입 완료에 필요한 정보
export interface SignUpInput extends SignUpDraft {
  onboardingRole: OnboardingRole;
}

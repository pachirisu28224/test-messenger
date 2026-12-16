import type { OnboardingRole } from "./user";

export type { OnboardingRole } from "./user";

export interface AuthUser {
  id: string;
  name: string | null;
  email: string;
  phone: string | null;
  onboardingRole: OnboardingRole | null;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface SignUpDraft {
  name: string;
  email: string;
  phone: string;
}

export interface SignUpInput extends SignUpDraft {
  onboardingRole: OnboardingRole;
}

// 인증 처리 결과
export type AuthResult =
  | {
      success: true;
    }
  | {
      success: false;
      message: string;
    };

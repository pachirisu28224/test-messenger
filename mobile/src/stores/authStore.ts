import { create } from "zustand";

import type {
  AuthUser,
  LoginInput,
  SignUpDraft,
  SignUpInput,
} from "@/types/auth";

interface AuthState {
  user: AuthUser | null;
  isAuthenticated: boolean;
  signUpDraft: SignUpDraft | null;

  login: (input: LoginInput) => void;
  logout: () => void;

  setSignUpDraft: (draft: SignUpDraft) => void;
  clearSignUpDraft: () => void;
  signUp: (input: SignUpInput) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  // 초기 인증 상태
  user: null,
  isAuthenticated: false,
  signUpDraft: null,

  // Mock 로그인
  login: ({ email }) => {
    set({
      user: {
        id: `mock-${Date.now()}`,
        name: null,
        email: email.trim(),
        phone: null,
        onboardingRole: null,
      },
      isAuthenticated: true,
      signUpDraft: null,
    });
  },

  // 로그아웃
  logout: () => {
    set({
      user: null,
      isAuthenticated: false,
      signUpDraft: null,
    });
  },

  // 회원가입 중간 정보 저장
  setSignUpDraft: (draft) => {
    set({
      signUpDraft: draft,
    });
  },

  // 회원가입 중간 정보 초기화
  clearSignUpDraft: () => {
    set({
      signUpDraft: null,
    });
  },

  // Mock 회원가입
  signUp: (input) => {
    set({
      user: {
        id: `mock-${Date.now()}`,
        name: input.name.trim(),
        email: input.email.trim(),
        phone: input.phone,
        onboardingRole: input.onboardingRole,
      },
      isAuthenticated: true,
      signUpDraft: null,
    });
  },
}));

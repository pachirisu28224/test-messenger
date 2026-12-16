import { create } from "zustand";

import type {
  AuthUser,
  AuthResult,
  LoginInput,
  SignUpDraft,
  SignUpInput,
} from "@/types/auth";

import { mockUsers } from "@/mocks/users";

interface AuthState {
  // 등록된 사용자 목록
  users: AuthUser[];

  // 현재 로그인한 사용자
  user: AuthUser | null;

  // 인증 상태
  isAuthenticated: boolean;

  // 회원가입 임시 데이터
  signUpDraft: SignUpDraft | null;

  // 인증 관련 기능
  login: (input: LoginInput) => AuthResult;
  logout: () => void;

  // 회원가입 관련 기능
  setSignUpDraft: (draft: SignUpDraft) => void;
  clearSignUpDraft: () => void;
  signUp: (input: SignUpInput) => AuthResult;
}

let userSequence = 0;

export const useAuthStore = create<AuthState>((set, get) => ({
  users: [...mockUsers],

  user: null,
  isAuthenticated: false,
  signUpDraft: null,

  // 로그인
  login: ({ email, password }) => {
    const normalizedEmail = email.trim().toLowerCase();

    if (!password.trim()) {
      return {
        success: false,
        message: "비밀번호를 입력해 주세요.",
      };
    }

    const foundUser = get().users.find(
      (user) => user.email.toLowerCase() === normalizedEmail,
    );

    if (!foundUser) {
      return {
        success: false,
        message: "등록되지 않은 이메일입니다.",
      };
    }

    set({
      user: foundUser,
      isAuthenticated: true,
      signUpDraft: null,
    });

    return {
      success: true,
    };
  },

  // 로그아웃
  logout: () => {
    set({
      user: null,
      isAuthenticated: false,
      signUpDraft: null,
    });
  },

  // 회원가입 임시 데이터 저장
  setSignUpDraft: (draft) => {
    set({
      signUpDraft: draft,
    });
  },

  // 회원가입 임시 데이터 초기화
  clearSignUpDraft: () => {
    set({
      signUpDraft: null,
    });
  },

  // 회원가입
  signUp: (input) => {
    const normalizedEmail = input.email.trim().toLowerCase();

    const existingUser = get().users.find(
      (user) => user.email.toLowerCase() === normalizedEmail,
    );

    if (existingUser) {
      return {
        success: false,
        message: "이미 가입된 이메일입니다.",
      };
    }

    const newUser: AuthUser = {
      id: `user-local-${Date.now()}-${userSequence++}`,
      name: input.name.trim(),
      email: normalizedEmail,
      phone: input.phone,
      onboardingRole: input.onboardingRole,
    };

    set((state) => ({
      users: [...state.users, newUser],
      user: newUser,
      isAuthenticated: true,
      signUpDraft: null,
    }));

    return {
      success: true,
    };
  },
}));

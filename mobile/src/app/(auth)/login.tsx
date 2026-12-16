import { useState } from "react";

import { View, Text, Pressable, StyleSheet, Alert } from "react-native";

import { useRouter } from "expo-router";

import ScreenContainer from "@/components/ui/ScreenContainer";
import ScreenHeader from "@/components/ui/ScreenHeader";
import TextField from "@/components/ui/TextField";
import Button from "@/components/ui/Button";

import { Colors } from "@/constants/colors";
import { Spacing, LayoutSpacing, TouchTarget } from "@/constants/spacing";

import { useAuthStore } from "@/stores/authStore";

export default function LoginScreen() {
  const router = useRouter();

  // Auth Store의 로그인 함수
  const login = useAuthStore((state) => state.login);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  function handleLogin() {
    setEmailError("");
    setPasswordError("");

    let isValid = true;

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setEmailError("올바른 이메일을 입력해 주세요.");
      isValid = false;
    }

    if (!password.trim()) {
      setPasswordError("비밀번호를 입력해 주세요.");
      isValid = false;
    }

    if (!isValid) return;

    // Mock 로그인
    const result = login({
      email,
      password,
    });

    if (!result.success) {
      Alert.alert("로그인 실패", result.message);
    }

    setPassword("");
  }

  function handleSignUp() {
    router.replace("/signup");
  }

  return (
    <ScreenContainer variant="auth" scrollable keyboardAvoiding>
      <ScreenHeader title="로그인" />

      <View style={styles.form}>
        {/* 입력창 영역 */}
        <View style={styles.inputGroup}>
          <TextField
            label="이메일"
            placeholder="이메일을 입력해 주세요."
            value={email}
            onChangeText={(text) => {
              setEmail(text);
              setEmailError("");
            }}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            error={emailError}
          />

          <TextField
            label="비밀번호"
            placeholder="비밀번호를 입력해 주세요."
            value={password}
            onChangeText={(text) => {
              setPassword(text);
              setPasswordError("");
            }}
            isPassword
            autoCapitalize="none"
            autoCorrect={false}
            error={passwordError}
          />
        </View>

        {/* 로그인 버튼 */}
        <Button title="로그인" onPress={handleLogin} />

        {/* 회원가입 안내 */}
        <View style={styles.signUpContainer}>
          <Text style={styles.signUpText}>아직 계정이 없으신가요?</Text>

          <Pressable
            style={styles.signUpButton}
            onPress={handleSignUp}
            accessibilityRole="button"
            accessibilityLabel="회원가입"
          >
            <Text style={styles.signUpLink}>회원가입</Text>
          </Pressable>
        </View>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  form: {
    paddingTop: Spacing.xxl,
    paddingBottom: Spacing.lg,
    gap: LayoutSpacing.sectionGap,
  },

  inputGroup: {
    gap: LayoutSpacing.inputGap,
  },

  signUpContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    flexWrap: "wrap",
    gap: LayoutSpacing.itemGap,
  },

  signUpButton: {
    minWidth: TouchTarget.minSize,
    minHeight: TouchTarget.minSize,
    alignItems: "center",
    justifyContent: "center",
  },

  signUpText: {
    fontSize: 14,
    color: Colors.neutral[300],
  },

  signUpLink: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.primary[500],
  },
});

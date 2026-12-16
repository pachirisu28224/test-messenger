import { useState, useCallback } from "react";
import { View, Text, StyleSheet, BackHandler, Keyboard } from "react-native";

import { useRouter, useFocusEffect } from "expo-router";

import ScreenContainer from "@/components/ui/ScreenContainer";
import ScreenHeader from "@/components/ui/ScreenHeader";
import StepIndicator from "@/components/ui/StepIndicator";
import TextField from "@/components/ui/TextField";
import Button from "@/components/ui/Button";

import { Colors } from "@/constants/colors";
import { Spacing, LayoutSpacing } from "@/constants/spacing";

import { useAuthStore } from "@/stores/authStore";

interface SignUpForm {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  phone: string;
}

type FormErrors = Partial<Record<keyof SignUpForm, string>>;

const TOTAL_STEPS = 5;
const INPUT_STEPS = 4;

const STEP_TITLES = [
  "이름을 입력해 주세요.",
  "이메일을 입력해 주세요.",
  "비밀번호를 설정해 주세요.",
  "휴대전화 번호를 입력해 주세요.",
];

export default function SignUpScreen() {
  const router = useRouter();

  const setSignUpDraft = useAuthStore((state) => state.setSignUpDraft);

  const clearSignUpDraft = useAuthStore((state) => state.clearSignUpDraft);

  const [step, setStep] = useState(1);

  const [form, setForm] = useState<SignUpForm>({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    phone: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});

  function updateField(field: keyof SignUpForm, value: string) {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [field]: "",
    }));
  }

  function validateStep() {
    const newErrors: FormErrors = {};

    switch (step) {
      case 1:
        if (!form.name.trim()) {
          newErrors.name = "이름을 입력해 주세요.";
        }
        break;

      case 2:
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
          newErrors.email = "올바른 이메일을 입력해 주세요.";
        }
        break;

      case 3:
        if (form.password.length < 8) {
          newErrors.password = "비밀번호는 8자 이상 입력해 주세요.";
        }

        if (!form.confirmPassword) {
          newErrors.confirmPassword = "비밀번호를 다시 입력해 주세요.";
        } else if (form.password !== form.confirmPassword) {
          newErrors.confirmPassword = "비밀번호가 일치하지 않습니다.";
        }
        break;

      case 4:
        if (!/^010\d{8}$/.test(form.phone)) {
          newErrors.phone = "올바른 휴대전화 번호를 입력해 주세요.";
        }
        break;
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  }

  function handleNext() {
    if (!validateStep()) return;

    Keyboard.dismiss();

    if (step < INPUT_STEPS) {
      setStep((prev) => prev + 1);
      return;
    }

    // 회원가입 중간 정보를 Auth Store에 저장
    setSignUpDraft({
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone,
    });

    // Step 5: 이용 유형 선택
    router.push("/select-role");
  }

  function handleBack() {
    Keyboard.dismiss();
    setErrors({});

    if (step > 1) {
      setStep((prev) => prev - 1);
    } else {
      clearSignUpDraft();

      if (router.canGoBack()) {
        router.back();
      } else {
        router.replace("/");
      }
    }
  }

  useFocusEffect(
    useCallback(() => {
      const subscription = BackHandler.addEventListener(
        "hardwareBackPress",
        () => {
          if (step > 1) {
            Keyboard.dismiss();
            setErrors({});
            setStep((prev) => prev - 1);
            return true;
          }

          clearSignUpDraft();
          return false;
        },
      );

      return () => subscription.remove();
    }, [step, clearSignUpDraft]),
  );

  function renderStep() {
    switch (step) {
      case 1:
        return (
          <TextField
            key="name"
            placeholder="이름"
            value={form.name}
            onChangeText={(text) => updateField("name", text)}
            error={errors.name}
            accessibilityLabel="이름"
          />
        );

      case 2:
        return (
          <TextField
            key="email"
            placeholder="example@email.com"
            value={form.email}
            onChangeText={(text) => updateField("email", text)}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            error={errors.email}
            accessibilityLabel="이메일"
          />
        );

      case 3:
        return (
          <View style={styles.passwordContainer}>
            <TextField
              label="비밀번호"
              placeholder="8자 이상 입력"
              value={form.password}
              onChangeText={(text) => updateField("password", text)}
              isPassword
              autoCapitalize="none"
              autoCorrect={false}
              error={errors.password}
            />

            <TextField
              label="비밀번호 확인"
              placeholder="비밀번호를 다시 입력해 주세요."
              value={form.confirmPassword}
              onChangeText={(text) => updateField("confirmPassword", text)}
              isPassword
              autoCapitalize="none"
              autoCorrect={false}
              error={errors.confirmPassword}
            />
          </View>
        );

      case 4:
        return (
          <TextField
            key="phone"
            placeholder="01012345678"
            value={form.phone}
            onChangeText={(text) =>
              updateField("phone", text.replace(/\D/g, ""))
            }
            keyboardType="phone-pad"
            maxLength={11}
            error={errors.phone}
            accessibilityLabel="휴대전화 번호"
          />
        );

      default:
        return null;
    }
  }

  return (
    <ScreenContainer variant="auth" scrollable keyboardAvoiding>
      <ScreenHeader onBack={handleBack} />

      <View style={styles.progressContainer}>
        <StepIndicator currentStep={step} totalSteps={TOTAL_STEPS} />
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>{STEP_TITLES[step - 1]}</Text>

        <View style={styles.inputContainer}>{renderStep()}</View>
      </View>

      <View style={styles.buttonContainer}>
        <Button title="다음" onPress={handleNext} />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  progressContainer: {
    paddingTop: Spacing.md,
  },

  content: {
    flex: 1,
    paddingTop: Spacing.xxl,
  },

  title: {
    fontSize: 24,
    fontWeight: "700",
    lineHeight: 34,
    color: Colors.neutral[600],
  },

  inputContainer: {
    marginTop: LayoutSpacing.sectionGap,
  },

  passwordContainer: {
    gap: LayoutSpacing.inputGap,
  },

  buttonContainer: {
    paddingTop: LayoutSpacing.sectionGap,
    paddingBottom: Spacing.lg,
  },
});

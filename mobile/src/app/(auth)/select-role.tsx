import { useState } from "react";
import { View, Text, StyleSheet, Alert } from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { useRouter, Redirect } from "expo-router";

import ScreenContainer from "@/components/ui/ScreenContainer";
import ScreenHeader from "@/components/ui/ScreenHeader";
import StepIndicator from "@/components/ui/StepIndicator";
import SelectionCard from "@/components/ui/SelectionCard";
import Button from "@/components/ui/Button";

import { Colors } from "@/constants/colors";
import { Spacing, LayoutSpacing } from "@/constants/spacing";

import { useAuthStore } from "@/stores/authStore";
import type { OnboardingRole } from "@/types/auth";

interface RoleOption {
  value: OnboardingRole;
  title: string;
  icon: keyof typeof Ionicons.glyphMap;
}

const ROLE_OPTIONS: RoleOption[] = [
  {
    value: "parent",
    title: "학부모",
    icon: "people-outline",
  },
  {
    value: "teacher",
    title: "선생님",
    icon: "school-outline",
  },
  {
    value: "admin",
    title: "학원장",
    icon: "business-outline",
  },
];

export default function SelectRoleScreen() {
  const router = useRouter();

  const signUpDraft = useAuthStore((state) => state.signUpDraft);

  const signUp = useAuthStore((state) => state.signUp);

  const [selectedRole, setSelectedRole] = useState<OnboardingRole | null>(null);

  // 회원가입 정보 없이 접근한 경우
  if (!signUpDraft) {
    return <Redirect href="/signup" />;
  }

  function handleNext() {
    if (!selectedRole || !signUpDraft) return;

    // Mock 회원가입 완료
    const result = signUp({
      ...signUpDraft,
      onboardingRole: selectedRole,
    });

    if (!result.success) {
      Alert.alert("회원가입 실패", result.message);
    }
  }

  return (
    <ScreenContainer variant="auth" scrollable>
      <ScreenHeader />

      <View style={styles.progressContainer}>
        <StepIndicator currentStep={5} totalSteps={5} />
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>어떻게 이용하시나요?</Text>

        <View style={styles.optionsContainer}>
          {ROLE_OPTIONS.map((option) => (
            <SelectionCard
              key={option.value}
              title={option.title}
              icon={option.icon}
              selected={selectedRole === option.value}
              onPress={() => setSelectedRole(option.value)}
            />
          ))}
        </View>
      </View>

      <View style={styles.buttonContainer}>
        <Button title="다음" onPress={handleNext} disabled={!selectedRole} />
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

  optionsContainer: {
    marginTop: LayoutSpacing.sectionGap,
    gap: LayoutSpacing.itemGap,
  },

  buttonContainer: {
    paddingTop: LayoutSpacing.sectionGap,
    paddingBottom: Spacing.lg,
  },
});

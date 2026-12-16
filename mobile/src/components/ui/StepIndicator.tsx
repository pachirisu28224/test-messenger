// Step Indicator Bar

import { View, StyleSheet } from "react-native";

import { Colors } from "@/constants/colors";
import { Spacing } from "@/constants/spacing";

interface StepIndicatorProps {
  currentStep: number;
  totalSteps: number;
}

export default function StepIndicator({
  currentStep,
  totalSteps,
}: StepIndicatorProps) {
  return (
    <View
      style={styles.container}
      accessible
      accessibilityRole="progressbar"
      accessibilityValue={{
        min: 0,
        max: totalSteps,
        now: currentStep,
        text: `전체 ${totalSteps}단계 중 ${currentStep}단계`,
      }}
    >
      {Array.from({ length: totalSteps }, (_, index) => (
        <View
          key={index}
          style={[
            styles.segment,
            index < currentStep ? styles.active : styles.inactive,
          ]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    gap: Spacing.sm,
  },

  segment: {
    flex: 1,
    height: 5,
    borderRadius: 999,
  },

  active: {
    backgroundColor: Colors.primary[500],
  },

  inactive: {
    backgroundColor: Colors.neutral[75],
  },
});

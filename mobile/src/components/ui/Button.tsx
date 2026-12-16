// 공통 버튼

import { Pressable, Text, StyleSheet } from "react-native";
import { Colors } from "@/constants/colors";
import { Spacing, LayoutSpacing } from "@/constants/spacing";

type ButtonVariant = "primary" | "outline" | "text";

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: ButtonVariant;
  disabled?: boolean;
}

export default function Button({
  title,
  onPress,
  variant = "primary",
  disabled = false,
}: ButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      style={({ pressed }) => [
        styles.button,
        styles[variant],
        disabled && styles.disabled,
        pressed && !disabled && styles.pressed,
      ]}
    >
      <Text
        style={[
          styles.label,
          variant === "primary" ? styles.primaryLabel : styles.secondaryLabel,
          disabled && styles.disabledLabel,
        ]}
      >
        {title}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 52,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: LayoutSpacing.buttonHorizontal,
    paddingVertical: Spacing.md,
  },
  primary: {
    backgroundColor: Colors.primary[500],
  },
  outline: {
    backgroundColor: Colors.neutral[0],
    borderWidth: 1,
    borderColor: Colors.primary[500],
  },
  text: {
    backgroundColor: "transparent",
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
  },
  primaryLabel: {
    color: Colors.neutral[0],
  },
  secondaryLabel: {
    color: Colors.primary[500],
  },
  disabled: {
    backgroundColor: Colors.neutral[75],
    borderWidth: 0,
  },
  disabledLabel: {
    color: Colors.neutral[200],
  },
  pressed: {
    opacity: 0.7,
  },
});

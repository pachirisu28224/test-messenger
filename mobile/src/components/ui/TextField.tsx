// 공통 입력창

import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  type TextInputProps,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import { Colors } from "@/constants/colors";
import { Spacing, LayoutSpacing, TouchTarget } from "@/constants/spacing";

interface TextFieldProps extends TextInputProps {
  label?: string;
  error?: string;
  isPassword?: boolean;
}

export default function TextField({
  label,
  error,
  isPassword = false,
  editable = true,
  onFocus,
  onBlur,
  ...props
}: TextFieldProps) {
  const [isFocused, setIsFocused] = useState(false);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  return (
    <View style={styles.container}>
      {label && <Text style={styles.label}>{label}</Text>}

      <View
        style={[
          styles.inputContainer,
          isFocused && styles.focused,
          !editable && styles.disabled,
          !!error && styles.error,
        ]}
      >
        <TextInput
          {...props}
          style={styles.input}
          editable={editable}
          placeholderTextColor={Colors.neutral[200]}
          secureTextEntry={isPassword && !isPasswordVisible}
          accessibilityLabel={props.accessibilityLabel ?? label}
          onFocus={(event) => {
            setIsFocused(true);
            onFocus?.(event);
          }}
          onBlur={(event) => {
            setIsFocused(false);
            onBlur?.(event);
          }}
        />

        {isPassword && (
          <Pressable
            style={styles.iconButton}
            disabled={!editable}
            onPress={() => setIsPasswordVisible((prev) => !prev)}
            accessibilityRole="button"
            accessibilityState={{ disabled: !editable }}
            accessibilityLabel={
              isPasswordVisible ? "비밀번호 숨기기" : "비밀번호 표시"
            }
          >
            <Ionicons
              name={isPasswordVisible ? "eye-outline" : "eye-off-outline"}
              size={22}
              color={Colors.neutral[300]}
            />
          </Pressable>
        )}
      </View>

      {!!error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: LayoutSpacing.itemGap,
  },

  label: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.neutral[600],
  },

  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    minHeight: 52,
    borderWidth: 1,
    borderColor: Colors.neutral[100],
    borderRadius: 12,
    backgroundColor: Colors.neutral[0],
    paddingHorizontal: LayoutSpacing.inputHorizontal,
  },

  input: {
    flex: 1,
    fontSize: 16,
    color: Colors.neutral[600],
    paddingVertical: Spacing.md,
  },

  focused: {
    borderColor: Colors.primary[500],
  },

  error: {
    borderColor: Colors.error.main,
  },

  disabled: {
    backgroundColor: Colors.neutral[75],
  },

  iconButton: {
    minWidth: TouchTarget.minSize,
    minHeight: TouchTarget.minSize,
    alignItems: "center",
    justifyContent: "center",
  },

  errorText: {
    fontSize: 12,
    color: Colors.error.main,
  },
});

// 공통 화면 레이아웃

import type { ReactNode } from "react";
import {
  View,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  type StyleProp,
  type ViewStyle,
} from "react-native";

import { SafeAreaView, type Edge } from "react-native-safe-area-context";

import { Colors } from "@/constants/colors";
import { LayoutSpacing } from "@/constants/spacing";

type ScreenVariant = "default" | "auth";

interface ScreenContainerProps {
  children: ReactNode;
  scrollable?: boolean;
  padded?: boolean;
  keyboardAvoiding?: boolean;
  edges?: Edge[];
  variant?: ScreenVariant;
  style?: StyleProp<ViewStyle>;
}

export default function ScreenContainer({
  children,
  scrollable = false,
  padded = true,
  keyboardAvoiding = false,
  edges = ["top", "bottom", "left", "right"],
  variant = "default",
  style,
}: ScreenContainerProps) {
  const paddingStyle =
    variant === "auth" ? styles.authPadding : styles.defaultPadding;

  const content = scrollable ? (
    <ScrollView
      style={styles.scrollView}
      contentContainerStyle={[
        styles.scrollContent,
        padded && paddingStyle,
        style,
      ]}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      {children}
    </ScrollView>
  ) : (
    <View style={[styles.content, padded && paddingStyle, style]}>
      {children}
    </View>
  );

  return (
    <SafeAreaView style={styles.container} edges={edges}>
      {keyboardAvoiding ? (
        <KeyboardAvoidingView
          style={styles.content}
          behavior={Platform.OS === "ios" ? "padding" : "height"}
        >
          {content}
        </KeyboardAvoidingView>
      ) : (
        content
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.neutral[0],
  },

  content: {
    flex: 1,
  },

  defaultPadding: {
    paddingHorizontal: LayoutSpacing.screenHorizontal,
  },

  authPadding: {
    paddingHorizontal: LayoutSpacing.authHorizontal,
  },

  scrollView: {
    flex: 1,
  },

  scrollContent: {
    flexGrow: 1,
  },
});

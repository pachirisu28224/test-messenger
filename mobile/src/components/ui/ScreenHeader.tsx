// 공통 화면 헤더

import type { ReactNode } from "react";

import { View, Text, Pressable, StyleSheet } from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

import { Colors } from "@/constants/colors";
import { TouchTarget } from "@/constants/spacing";

interface ScreenHeaderProps {
  title?: string;
  showBackButton?: boolean;
  onBack?: () => void;
  rightAction?: ReactNode;
}

export default function ScreenHeader({
  title,
  showBackButton = true,
  onBack,
  rightAction,
}: ScreenHeaderProps) {
  const router = useRouter();

  function handleBack() {
    if (onBack) {
      onBack();
    } else if (router.canGoBack()) {
      router.back();
    }
  }

  return (
    <View style={styles.container}>
      <View style={styles.side}>
        {showBackButton && (
          <Pressable
            style={styles.iconButton}
            onPress={handleBack}
            accessibilityRole="button"
            accessibilityLabel="뒤로가기"
          >
            <Ionicons name="arrow-back" size={24} color={Colors.neutral[600]} />
          </Pressable>
        )}
      </View>

      <View style={styles.titleContainer}>
        {title && (
          <Text style={styles.title} numberOfLines={1}>
            {title}
          </Text>
        )}
      </View>

      <View style={styles.side}>{rightAction}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    minHeight: 56,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.neutral[0],
  },

  side: {
    width: TouchTarget.minSize,
    alignItems: "center",
    justifyContent: "center",
  },

  iconButton: {
    width: TouchTarget.minSize,
    height: TouchTarget.minSize,
    alignItems: "center",
    justifyContent: "center",
  },

  titleContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },

  title: {
    fontSize: 18,
    fontWeight: "600",
    color: Colors.neutral[600],
  },
});

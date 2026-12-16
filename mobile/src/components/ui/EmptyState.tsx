// 빈 화면 안내

import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { Colors } from "@/constants/colors";
import { Spacing, LayoutSpacing } from "@/constants/spacing";

interface EmptyStateProps {
  icon?: keyof typeof Ionicons.glyphMap;
  title: string;
  description?: string;
}

export default function EmptyState({
  icon = "search-outline",
  title,
  description,
}: EmptyStateProps) {
  return (
    <View style={styles.container}>
      <Ionicons name={icon} size={48} color={Colors.neutral[200]} />

      <Text style={styles.title}>{title}</Text>

      {description && <Text style={styles.description}>{description}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: Spacing.lg,
    paddingVertical: LayoutSpacing.emptyStateVertical,
    gap: LayoutSpacing.itemGap,
  },

  title: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.neutral[400],
    textAlign: "center",
  },

  description: {
    fontSize: 14,
    color: Colors.neutral[300],
    textAlign: "center",
  },
});

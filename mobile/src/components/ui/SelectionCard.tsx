// 공통 선택 카드

import { Text, Pressable, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { Colors } from "@/constants/colors";
import { Spacing, LayoutSpacing } from "@/constants/spacing";

interface SelectionCardProps {
  title: string;
  icon: keyof typeof Ionicons.glyphMap;
  selected: boolean;
  onPress: () => void;
}

export default function SelectionCard({
  title,
  icon,
  selected,
  onPress,
}: SelectionCardProps) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="radio"
      accessibilityState={{ checked: selected }}
      style={[styles.container, selected && styles.selectedContainer]}
    >
      <Ionicons
        name={icon}
        size={26}
        color={selected ? Colors.primary[500] : Colors.neutral[300]}
      />

      <Text style={[styles.title, selected && styles.selectedTitle]}>
        {title}
      </Text>

      {selected && (
        <Ionicons name="checkmark" size={24} color={Colors.primary[500]} />
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    minHeight: 76,
    paddingHorizontal: LayoutSpacing.cardPadding,
    gap: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.neutral[75],
    borderRadius: 16,
    backgroundColor: Colors.neutral[50],
  },

  selectedContainer: {
    borderColor: Colors.primary[500],
    backgroundColor: Colors.primary[50],
  },

  title: {
    flex: 1,
    fontSize: 17,
    fontWeight: "600",
    color: Colors.neutral[400],
  },

  selectedTitle: {
    color: Colors.primary[500],
  },
});

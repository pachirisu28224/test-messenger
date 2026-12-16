import { View, ScrollView, Text, Pressable, StyleSheet } from "react-native";

import { Colors } from "@/constants/colors";
import { Spacing, LayoutSpacing, TouchTarget } from "@/constants/spacing";

import type { NoticeCategory } from "@/types/messenger";

export type NoticeFilterCategory = "all" | NoticeCategory;

interface NoticeCategoryFilterProps {
  selectedCategory: NoticeFilterCategory;
  onCategoryChange: (category: NoticeFilterCategory) => void;
}

const categories: {
  value: NoticeFilterCategory;
  label: string;
}[] = [
  { value: "all", label: "전체" },
  { value: "general", label: "일반" },
  { value: "class", label: "수업" },
  { value: "schedule", label: "일정" },
  { value: "payment", label: "수강료" },
];

export default function NoticeCategoryFilter({
  selectedCategory,
  onCategoryChange,
}: NoticeCategoryFilterProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      {categories.map((category) => {
        const isSelected = selectedCategory === category.value;

        return (
          <Pressable
            key={category.value}
            style={styles.touchArea}
            onPress={() => onCategoryChange(category.value)}
            accessibilityRole="button"
            accessibilityLabel={`${category.label} 공지 필터`}
            accessibilityState={{
              selected: isSelected,
            }}
          >
            <View
              style={[
                styles.categoryButton,
                isSelected && styles.selectedButton,
              ]}
            >
              <Text
                style={[styles.categoryText, isSelected && styles.selectedText]}
              >
                {category.label}
              </Text>
            </View>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: LayoutSpacing.screenHorizontal,
    paddingVertical: Spacing.sm,
    alignItems: "center",
    gap: LayoutSpacing.itemGap,
  },

  touchArea: {
    minWidth: TouchTarget.minSize,
    minHeight: TouchTarget.minSize,
    justifyContent: "center",
  },

  categoryButton: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: 20,
    backgroundColor: Colors.primary[50],
    alignItems: "center",
    justifyContent: "center",
  },

  selectedButton: {
    backgroundColor: Colors.primary[500],
  },

  categoryText: {
    fontSize: 14,
    fontWeight: "500",
    color: Colors.neutral[300],
  },

  selectedText: {
    color: Colors.neutral[0],
    fontWeight: "600",
  },
});

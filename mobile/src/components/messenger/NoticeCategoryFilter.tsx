import { ScrollView, Text, Pressable, StyleSheet } from "react-native";

import { Colors } from "@/constants/colors";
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
            style={[styles.categoryButton, isSelected && styles.selectedButton]}
            onPress={() => onCategoryChange(category.value)}
            accessibilityRole="button"
            accessibilityState={{
              selected: isSelected,
            }}
          >
            <Text
              style={[styles.categoryText, isSelected && styles.selectedText]}
            >
              {category.label}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    alignItems: "center",
    gap: 8,
  },

  categoryButton: {
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 20,
    backgroundColor: Colors.primary[50],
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

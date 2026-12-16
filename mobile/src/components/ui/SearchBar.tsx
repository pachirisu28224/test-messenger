// 검색 입력창

import { View, TextInput, Pressable, StyleSheet } from "react-native";

import { Ionicons } from "@expo/vector-icons";

import { Colors } from "@/constants/colors";
import { Spacing, LayoutSpacing, TouchTarget } from "@/constants/spacing";

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  autoFocus?: boolean;
}

export default function SearchBar({
  value,
  onChangeText,
  placeholder = "검색어를 입력하세요.",
  autoFocus = false,
}: SearchBarProps) {
  return (
    <View style={styles.container}>
      {/* 검색 아이콘 */}
      <Ionicons name="search-outline" size={22} color={Colors.neutral[300]} />

      {/* 검색 입력창 */}
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={Colors.neutral[200]}
        autoCorrect={false}
        autoCapitalize="none"
        returnKeyType="search"
        accessibilityLabel={placeholder}
        autoFocus={autoFocus}
      />

      {/* 검색어 초기화 버튼 */}
      {value.length > 0 && (
        <Pressable
          style={styles.clearButton}
          onPress={() => onChangeText("")}
          accessibilityRole="button"
          accessibilityLabel="검색어 지우기"
        >
          <Ionicons name="close-circle" size={20} color={Colors.neutral[200]} />
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.neutral[50],
    borderWidth: 1,
    borderColor: Colors.neutral[75],
    borderRadius: 12,
    paddingLeft: LayoutSpacing.inputHorizontal,
    paddingRight: Spacing.sm,
    minHeight: TouchTarget.minSize + 2,
    gap: LayoutSpacing.iconGap,
  },

  input: {
    flex: 1,
    fontSize: 15,
    color: Colors.neutral[600],
    paddingVertical: Spacing.sm,
  },

  clearButton: {
    minWidth: TouchTarget.minSize,
    minHeight: TouchTarget.minSize,
    alignItems: "center",
    justifyContent: "center",
  },
});

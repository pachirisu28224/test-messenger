import { useState } from "react";

import { View, TextInput, Pressable, StyleSheet } from "react-native";

import { Ionicons } from "@expo/vector-icons";

import { Colors } from "@/constants/colors";
import { Spacing, LayoutSpacing, TouchTarget } from "@/constants/spacing";

interface MessageInputProps {
  onSend: (content: string) => void;
}

export default function MessageInput({ onSend }: MessageInputProps) {
  const [text, setText] = useState("");

  const canSend = text.trim().length > 0;

  function handleSend() {
    if (!canSend) return;

    onSend(text.trim());
    setText("");
  }

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        value={text}
        onChangeText={setText}
        placeholder="메시지를 입력하세요."
        placeholderTextColor={Colors.neutral[200]}
        accessibilityLabel="메시지 입력"
        multiline
        maxLength={2000}
      />

      <Pressable
        style={[styles.sendButton, !canSend && styles.disabledButton]}
        onPress={handleSend}
        disabled={!canSend}
        accessibilityRole="button"
        accessibilityLabel="메시지 전송"
        accessibilityState={{
          disabled: !canSend,
        }}
      >
        <Ionicons name="send" size={24} color={Colors.neutral[0]} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "flex-end",
    paddingHorizontal: LayoutSpacing.screenHorizontal,
    paddingVertical: Spacing.md,
    gap: LayoutSpacing.itemGap,
    backgroundColor: Colors.neutral[0],
    borderTopWidth: 1,
    borderTopColor: Colors.neutral[75],
  },

  input: {
    flex: 1,
    minWidth: 0,
    minHeight: 56,
    maxHeight: 150,
    backgroundColor: Colors.neutral[50],
    borderWidth: 1,
    borderColor: Colors.neutral[100],
    borderRadius: 28,
    paddingHorizontal: LayoutSpacing.inputHorizontal,
    paddingVertical: Spacing.md,
    fontSize: 16,
    lineHeight: 24,
    color: Colors.neutral[600],
  },

  sendButton: {
    width: 52,
    height: 52,
    minWidth: TouchTarget.minSize,
    minHeight: TouchTarget.minSize,
    borderRadius: 26,
    backgroundColor: Colors.primary[500],
    justifyContent: "center",
    alignItems: "center",
    flexShrink: 0,
  },

  disabledButton: {
    backgroundColor: Colors.primary[200],
  },
});

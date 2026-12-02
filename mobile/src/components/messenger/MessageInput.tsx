import { useState } from "react";
import { View, TextInput, Pressable, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Colors } from "@/constants/colors";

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
        multiline
        maxLength={2000}
      />

      <Pressable
        style={[styles.sendButton, !canSend && styles.disabledButton]}
        onPress={handleSend}
        disabled={!canSend}
        accessibilityLabel="메시지 전송"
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
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 10,
    backgroundColor: Colors.neutral[0],
    borderTopWidth: 1,
    borderTopColor: Colors.neutral[75],
  },

  input: {
    flex: 1,
    minHeight: 56,
    maxHeight: 150,
    backgroundColor: Colors.neutral[50],
    borderWidth: 1,
    borderColor: Colors.neutral[100],
    borderRadius: 28,
    paddingHorizontal: 18,
    paddingVertical: 15,
    fontSize: 16,
    lineHeight: 24,
    color: Colors.neutral[600],
  },

  sendButton: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: Colors.primary[500],
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 2,
  },

  disabledButton: {
    backgroundColor: Colors.primary[200],
  },
});

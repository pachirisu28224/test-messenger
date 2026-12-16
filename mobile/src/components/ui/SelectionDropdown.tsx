import { useRef, useState, useEffect } from "react";

import {
  View,
  Text,
  Pressable,
  Modal,
  ScrollView,
  StyleSheet,
  useWindowDimensions,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import type { ComponentProps, ComponentRef } from "react";

import { Colors } from "@/constants/colors";
import { Spacing, LayoutSpacing, TouchTarget } from "@/constants/spacing";

type IconName = ComponentProps<typeof Ionicons>["name"];

export interface DropdownItem {
  id: string;
  label: string;
  description?: string;
  icon?: IconName;
}

interface SelectionDropdownProps {
  label: string;
  icon: IconName;
  items: DropdownItem[];
  selectedId: string | null;
  onSelect: (id: string) => boolean;
  accessibilityLabel: string;
  variant?: "academy" | "child" | "role";
  placeholder?: boolean;
  disabled?: boolean;
}

interface AnchorLayout {
  x: number;
  y: number;
  width: number;
  height: number;
}

export default function SelectionDropdown({
  label,
  icon,
  items,
  selectedId,
  onSelect,
  accessibilityLabel,
  variant = "academy",
  placeholder = false,
  disabled = false,
}: SelectionDropdownProps) {
  const triggerRef = useRef<ComponentRef<typeof View>>(null);
  const overlayRef = useRef<ComponentRef<typeof View>>(null);

  const [visible, setVisible] = useState(false);

  const [anchor, setAnchor] = useState<AnchorLayout | null>(null);

  const [overlayOrigin, setOverlayOrigin] = useState<{
    x: number;
    y: number;
  } | null>(null);

  const { width: screenWidth, height: screenHeight } = useWindowDimensions();

  const isDisabled = disabled || items.length === 0;
  const isRole = variant === "role";

  function closeDropdown() {
    setVisible(false);
    setOverlayOrigin(null);
  }

  useEffect(() => {
    setVisible(false);
    setOverlayOrigin(null);
  }, [screenWidth, screenHeight]);

  useEffect(() => {
    if (isDisabled) {
      setVisible(false);
      setOverlayOrigin(null);
    }
  }, [isDisabled]);

  function openDropdown() {
    if (isDisabled) return;

    triggerRef.current?.measureInWindow((x, y, width, height) => {
      if (width <= 0 || height <= 0) return;

      setAnchor({
        x,
        y,
        width,
        height,
      });

      setOverlayOrigin(null);
      setVisible(true);
    });
  }

  function measureOverlay() {
    overlayRef.current?.measureInWindow((x, y) => {
      setOverlayOrigin({ x, y });
    });
  }

  const horizontalMargin = LayoutSpacing.screenHorizontal;
  const dropdownGap = Spacing.sm;

  const menuWidth = Math.min(
    Math.max(
      anchor?.width ?? 0,
      variant === "child" ? 130 : variant === "role" ? 220 : 200,
    ),
    screenWidth - horizontalMargin * 2,
  );

  const anchorX = (anchor?.x ?? 0) - (overlayOrigin?.x ?? 0);

  const anchorY = (anchor?.y ?? 0) - (overlayOrigin?.y ?? 0);

  const preferredLeft = isRole
    ? anchorX + (anchor?.width ?? 0) - menuWidth
    : anchorX;

  const menuLeft = Math.max(
    horizontalMargin,
    Math.min(preferredLeft, screenWidth - menuWidth - horizontalMargin),
  );

  const menuTop = anchorY + (anchor?.height ?? 0) + dropdownGap;

  const menuMaxHeight = Math.max(
    0,
    Math.min(280, screenHeight - menuTop - Spacing.lg),
  );

  return (
    <View
      style={[
        styles.wrapper,
        variant === "academy" && styles.academyWrapper,
        variant === "child" && styles.childWrapper,
        variant === "role" && styles.roleWrapper,
      ]}
    >
      {/* 선택 버튼의 실제 터치 영역 */}
      <Pressable
        style={styles.touchArea}
        disabled={isDisabled}
        onPress={openDropdown}
        accessibilityRole="button"
        accessibilityLabel={`${accessibilityLabel}: ${label}`}
        accessibilityState={{
          disabled: isDisabled,
          expanded: visible,
        }}
      >
        {/* 화면에 표시되는 선택 버튼 */}
        <View
          ref={triggerRef}
          collapsable={false}
          style={[
            styles.trigger,
            isRole && styles.roleTrigger,
            visible && styles.activeTrigger,
          ]}
        >
          <Ionicons name={icon} size={18} color={Colors.primary[500]} />

          <Text
            style={[
              styles.triggerText,
              variant === "academy" && styles.academyTriggerText,
              isRole && styles.roleTriggerText,
              placeholder && styles.placeholder,
            ]}
            numberOfLines={1}
            ellipsizeMode="tail"
          >
            {label}
          </Text>

          {!isDisabled && (
            <Ionicons
              name={visible ? "chevron-up" : "chevron-down"}
              size={15}
              color={isRole ? Colors.primary[500] : Colors.neutral[300]}
            />
          )}
        </View>
      </Pressable>

      {/* Overlay Dropdown */}
      <Modal
        visible={visible}
        transparent
        animationType="none"
        statusBarTranslucent
        navigationBarTranslucent
        onRequestClose={closeDropdown}
        onShow={measureOverlay}
      >
        <View
          ref={overlayRef}
          collapsable={false}
          style={styles.overlay}
          onLayout={measureOverlay}
        >
          {/* 투명한 외부 터치 영역 */}
          <Pressable
            style={styles.dismissArea}
            onPress={closeDropdown}
            accessibilityLabel="선택 목록 닫기"
          />

          {/* 선택 목록 */}
          {anchor && overlayOrigin && (
            <View
              style={[
                styles.dropdown,
                {
                  top: menuTop,
                  left: menuLeft,
                  width: menuWidth,
                  maxHeight: menuMaxHeight,
                },
              ]}
            >
              <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.list}
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
              >
                {items.map((item) => {
                  const selected = item.id === selectedId;

                  return (
                    <Pressable
                      key={item.id}
                      style={[styles.item, selected && styles.selectedItem]}
                      accessibilityRole="radio"
                      accessibilityState={{ selected }}
                      onPress={() => {
                        const success = onSelect(item.id);

                        if (success) {
                          closeDropdown();
                        }
                      }}
                    >
                      {item.icon && (
                        <Ionicons
                          name={item.icon}
                          size={18}
                          color={
                            selected ? Colors.primary[500] : Colors.neutral[300]
                          }
                        />
                      )}

                      <View style={styles.itemContent}>
                        <Text
                          style={[
                            styles.itemLabel,
                            selected && styles.selectedLabel,
                          ]}
                        >
                          {item.label}
                        </Text>

                        {item.description && (
                          <Text style={styles.itemDescription}>
                            {item.description}
                          </Text>
                        )}
                      </View>

                      {selected && (
                        <Ionicons
                          name="checkmark"
                          size={18}
                          color={Colors.primary[500]}
                        />
                      )}
                    </Pressable>
                  );
                })}
              </ScrollView>
            </View>
          )}
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    minWidth: 0,
  },

  academyWrapper: {
    flex: 1,
  },

  childWrapper: {
    maxWidth: "45%",
  },

  roleWrapper: {
    alignSelf: "center",
  },

  touchArea: {
    minWidth: TouchTarget.minSize,
    minHeight: TouchTarget.minSize,
    justifyContent: "center",
  },

  trigger: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.neutral[0],
    borderWidth: 1,
    borderColor: Colors.neutral[100],
    borderRadius: 10,
    paddingHorizontal: Spacing.sm,
    minHeight: TouchTarget.minSize,
    gap: LayoutSpacing.iconGap,
  },

  roleTrigger: {
    minHeight: 38,
    backgroundColor: Colors.primary[50],
    borderColor: Colors.primary[50],
  },

  activeTrigger: {
    borderColor: Colors.primary[500],
  },

  triggerText: {
    flexShrink: 1,
    fontSize: 14,
    fontWeight: "500",
    color: Colors.neutral[600],
  },

  academyTriggerText: {
    flex: 1,
  },

  roleTriggerText: {
    color: Colors.primary[500],
    fontWeight: "600",
  },

  placeholder: {
    color: Colors.neutral[300],
  },

  overlay: {
    flex: 1,
    backgroundColor: "transparent",
  },

  dismissArea: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: "transparent",
  },

  dropdown: {
    position: "absolute",
    backgroundColor: Colors.neutral[0],
    borderWidth: 1,
    borderColor: Colors.neutral[100],
    borderRadius: 12,

    // Android 그림자
    elevation: 8,

    // iOS 그림자
    shadowColor: "#000000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.12,
    shadowRadius: 8,

    zIndex: 100,
  },

  scrollView: {
    flexGrow: 0,
  },

  list: {
    padding: LayoutSpacing.dropdownPadding,
    gap: LayoutSpacing.dropdownItemGap,
  },

  item: {
    flexDirection: "row",
    alignItems: "center",
    minHeight: TouchTarget.minSize,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.sm,
    borderRadius: 8,
    gap: LayoutSpacing.iconGap,
  },

  selectedItem: {
    backgroundColor: Colors.primary[50],
  },

  itemContent: {
    flex: 1,
    gap: LayoutSpacing.textGap,
  },

  itemLabel: {
    fontSize: 14,
    fontWeight: "500",
    color: Colors.neutral[600],
  },

  selectedLabel: {
    color: Colors.primary[500],
    fontWeight: "600",
  },

  itemDescription: {
    fontSize: 12,
    color: Colors.neutral[300],
  },
});

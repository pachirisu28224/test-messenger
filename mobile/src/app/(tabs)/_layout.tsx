import { Tabs } from "expo-router";

import { Ionicons } from "@expo/vector-icons";

import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Colors } from "@/constants/colors";
import { Spacing, TouchTarget } from "@/constants/spacing";

const TAB_BAR_HEIGHT = TouchTarget.minSize + Spacing.sm * 2;

export default function TabLayout() {
  const insets = useSafeAreaInsets();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,

        tabBarActiveTintColor: Colors.primary[500],
        tabBarInactiveTintColor: Colors.neutral[300],

        tabBarStyle: {
          backgroundColor: Colors.neutral[0],
          borderTopColor: Colors.neutral[100],

          height: TAB_BAR_HEIGHT + insets.bottom,

          paddingTop: Spacing.sm,
          paddingBottom: insets.bottom + Spacing.sm,
        },

        tabBarItemStyle: {
          minWidth: TouchTarget.minSize,
          minHeight: TouchTarget.minSize,
        },

        tabBarLabelStyle: {
          fontSize: 12,
        },
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: "홈",
          tabBarIcon: ({ focused }) => (
            <Ionicons
              name={focused ? "home" : "home-outline"}
              size={24}
              color={focused ? Colors.primary[500] : Colors.neutral[300]}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="messages"
        options={{
          title: "메시지",
          tabBarIcon: ({ focused }) => (
            <Ionicons
              name={focused ? "chatbubble" : "chatbubble-outline"}
              size={24}
              color={focused ? Colors.primary[500] : Colors.neutral[300]}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="calendar"
        options={{
          title: "일정",
          tabBarIcon: ({ focused }) => (
            <Ionicons
              name={focused ? "calendar" : "calendar-outline"}
              size={24}
              color={focused ? Colors.primary[500] : Colors.neutral[300]}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="more"
        options={{
          title: "더보기",
          tabBarIcon: ({ focused }) => (
            <Ionicons
              name="ellipsis-horizontal"
              size={24}
              color={focused ? Colors.primary[500] : Colors.neutral[300]}
            />
          ),
        }}
      />
    </Tabs>
  );
}

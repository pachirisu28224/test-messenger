import { useFonts } from "expo-font";
import { Ionicons } from "@expo/vector-icons";

import { DarkTheme, DefaultTheme, ThemeProvider, Stack } from "expo-router";

import * as SplashScreen from "expo-splash-screen";

import { useColorScheme } from "react-native";

import { AnimatedSplashOverlay } from "@/components/animated-icon";

import ServiceContextInitializer from "@/components/ServiceContextInitializer";

import { useAuthStore } from "@/stores/authStore";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const colorScheme = useColorScheme();

  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  const [fontsLoaded, fontError] = useFonts(Ionicons.font);

  if (fontError) {
    throw fontError;
  }

  if (!fontsLoaded) {
    return null;
  }

  return (
    <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
      <AnimatedSplashOverlay />

      <ServiceContextInitializer />

      <Stack
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Protected guard={!isAuthenticated}>
          <Stack.Screen name="index" />
          <Stack.Screen name="(auth)" />
        </Stack.Protected>

        <Stack.Protected guard={isAuthenticated}>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="chat/[id]" />
          <Stack.Screen name="notice/[id]" />
        </Stack.Protected>
      </Stack>
    </ThemeProvider>
  );
}

import { View, StyleSheet } from "react-native";
import { useRouter } from "expo-router";

import ScreenContainer from "@/components/ui/ScreenContainer";
import BrandLogo from "@/components/ui/BrandLogo";
import Button from "@/components/ui/Button";

import { Spacing } from "@/constants/spacing";

export default function WelcomeScreen() {
  const router = useRouter();

  function handleLogin() {
    router.push("/login");
  }

  function handleSignUp() {
    router.push("/signup");
  }

  return (
    <ScreenContainer variant="auth">
      <View style={styles.logoContainer}>
        <BrandLogo width={220} height={80} />
      </View>

      <View style={styles.buttonContainer}>
        <Button title="로그인" onPress={handleLogin} />

        <Button title="회원가입" variant="outline" onPress={handleSignUp} />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  logoContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  buttonContainer: {
    gap: Spacing.sm,
    paddingBottom: Spacing.lg,
  },
});

// 브랜드 로고
import { Image, StyleSheet } from "react-native";

interface BrandLogoProps {
  width?: number;
  height?: number;
}

export default function BrandLogo({
  width = 180,
  height = 60,
}: BrandLogoProps) {
  return (
    <Image
      source={require("../../../assets/brand/logo.png")}
      style={[
        styles.logo,
        {
          width,
          height,
        },
      ]}
      resizeMode="contain"
      accessibilityLabel="CONNEPT 로고"
    />
  );
}

const styles = StyleSheet.create({
  logo: {
    alignSelf: "center",
  },
});

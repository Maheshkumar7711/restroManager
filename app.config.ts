import { ExpoConfig } from "expo/config";

const { colors } = require("./src/shared/theme/index.ts");

const config: ExpoConfig = {
  name: "restroManager",
  slug: "restroManager",
  version: "1.0.0",
  orientation: "portrait",
  icon: "./assets/images/icon.png",
  scheme: "restromanager",
  userInterfaceStyle: "automatic",
  newArchEnabled: true,
  ios: {
    supportsTablet: true,
  },
  android: {
    adaptiveIcon: {
      backgroundColor: colors.adaptiveIconBackground,
      foregroundImage: "./assets/images/android-icon-foreground.png",
      backgroundImage: "./assets/images/android-icon-background.png",
      monochromeImage: "./assets/images/android-icon-monochrome.png",
    },
    edgeToEdgeEnabled: true,
    predictiveBackGestureEnabled: false,
    package: "com.mk47malhi.restroManager",
  },
  web: {
    output: "static",
    favicon: "./assets/images/favicon.png",
  },
  plugins: [
    "expo-router",
    [
      "expo-splash-screen",
      {
        image: "./assets/images/restroAppicon.png",
        imageWidth: 96,
        resizeMode: "contain",
        backgroundColor: colors.background,
        dark: {
          backgroundColor: colors.background,
        },
      },
    ],
  ],
  experiments: {
    typedRoutes: true,
    reactCompiler: true,
  },
};

export default config;

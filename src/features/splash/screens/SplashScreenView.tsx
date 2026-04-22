import { Image } from "expo-image";
import { useRouter } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect, useRef } from "react";
import { Animated, StyleSheet, Text, View } from "react-native";
import { moderateScale } from "react-native-size-matters";

import { appImages } from "@shared/assets";
import { AppScreen } from "@shared/components";
import { colors, spacing } from "@shared/theme";

export function SplashScreenView() {
  const router = useRouter();
  const fade = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(8)).current;

  useEffect(() => {
    const hideNativeSplash = requestAnimationFrame(() => {
      void SplashScreen.hideAsync();
    });

    Animated.parallel([
      Animated.timing(fade, {
        toValue: 1,
        duration: 550,
        useNativeDriver: true,
      }),
      Animated.timing(translateY, {
        toValue: 0,
        duration: 550,
        useNativeDriver: true,
      }),
    ]).start();

    const timer = setTimeout(() => {
      Animated.timing(fade, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }).start(() => router.replace("/signin"));
    }, 1250);

    return () => {
      cancelAnimationFrame(hideNativeSplash);
      clearTimeout(timer);
    };
  }, [fade, router, translateY]);

  return (
    <AppScreen>
      <View style={styles.container}>
        <Animated.View style={[styles.brandBlock, { opacity: fade, transform: [{ translateY }] }]}>
          <View style={styles.iconFrame}>
            <Image contentFit="contain" source={appImages.restroAppIcon} style={styles.logo} />
          </View>
          <Text style={styles.title}>RestroManager</Text>
          <Text style={styles.subtitle}>Precision management for modern dining.</Text>
        </Animated.View>
      </View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    backgroundColor: colors.background,
  },
  brandBlock: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.md,
  },
  iconFrame: {
    width: moderateScale(64),
    height: moderateScale(64),
    borderRadius: moderateScale(14),
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.primarySoft,
  },
  logo: {
    width: moderateScale(30),
    height: moderateScale(30),
  },
  title: {
    color: colors.primary,
    fontSize: moderateScale(40),
    fontWeight: "800",
    letterSpacing: -0.7,
  },
  subtitle: {
    color: colors.mutedText,
    fontSize: moderateScale(15),
    textAlign: "center",
    maxWidth: 280,
  },
});

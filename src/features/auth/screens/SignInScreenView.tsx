import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useFocusEffect } from "@react-navigation/native";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  BackHandler,
  Keyboard,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { moderateScale, verticalScale } from "react-native-size-matters";

import { appIcons, appImages } from "@shared/assets";
import { AppButton, AppScreen, AppTextInput } from "@shared/components";
import { colors, radii, spacing } from "@shared/theme";

export function SignInScreenView() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const scrollRef = useRef<ScrollView | null>(null);
  const fieldPositions = useRef<Record<string, number>>({});
  const lastFocusedField = useRef<string | null>(null);
  const focusedInputTarget = useRef<unknown>(null);
  const [isKeyboardVisible, setIsKeyboardVisible] = useState(false);
  const [keyboardHeight, setKeyboardHeight] = useState(0);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const hasCredentials = email.trim().length > 0 && password.trim().length > 0;

  useFocusEffect(
    useCallback(() => {
      if (Platform.OS !== "android") {
        return undefined;
      }

      const onBackPress = () => {
        BackHandler.exitApp();
        return true;
      };

      const subscription = BackHandler.addEventListener("hardwareBackPress", onBackPress);
      return () => subscription.remove();
    }, [])
  );

  useEffect(() => {
    const showSubscription = Keyboard.addListener("keyboardDidShow", (event) => {
      setIsKeyboardVisible(true);
      setKeyboardHeight(event.endCoordinates.height);
      if (focusedInputTarget.current) {
        (
          scrollRef.current as unknown as {
            scrollResponderScrollNativeHandleToKeyboard?: (
              nodeHandle: unknown,
              additionalOffset?: number,
              preventNegativeScrollOffset?: boolean
            ) => void;
          } | null
        )?.scrollResponderScrollNativeHandleToKeyboard?.(focusedInputTarget.current, verticalScale(78), true);
        return;
      }
      if (lastFocusedField.current) {
        setTimeout(() => {
          scrollToField(lastFocusedField.current!);
        }, 60);
      }
    });

    const hideSubscription = Keyboard.addListener("keyboardDidHide", () => {
      setIsKeyboardVisible(false);
      setKeyboardHeight(0);
      scrollRef.current?.scrollTo({ y: 0, animated: true });
    });

    return () => {
      showSubscription.remove();
      hideSubscription.remove();
    };
  }, []);

  const scrollToField = (fieldName: string) => {
    const fieldY = fieldPositions.current[fieldName] ?? 0;
    const scrollOffset = Math.max(0, fieldY - verticalScale(18));
    scrollRef.current?.scrollTo({ y: scrollOffset, animated: true });
  };

  const onFieldFocus = (fieldName: string, event: { target: unknown }) => {
    lastFocusedField.current = fieldName;
    focusedInputTarget.current = event.target;
    if (isKeyboardVisible) {
      (
        scrollRef.current as unknown as {
          scrollResponderScrollNativeHandleToKeyboard?: (
            nodeHandle: unknown,
            additionalOffset?: number,
            preventNegativeScrollOffset?: boolean
          ) => void;
        } | null
      )?.scrollResponderScrollNativeHandleToKeyboard?.(event.target, verticalScale(78), true);
    }
  };

  return (
    <AppScreen contentStyle={styles.screenContent} withKeyboardAvoid>
      <ScrollView
        ref={scrollRef}
        bounces={false}
        contentContainerStyle={[
          styles.container,
          {
            paddingBottom: isKeyboardVisible
              ? Math.min(keyboardHeight * 0.28, verticalScale(120)) + insets.bottom + verticalScale(12)
              : insets.bottom + verticalScale(12),
          },
        ]}
        keyboardShouldPersistTaps="handled"
        scrollEnabled={isKeyboardVisible}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.brandWrap}>
          <View style={styles.iconFrame}>
            <Image contentFit="contain" source={appImages.restroAppIcon} style={styles.logo} />
          </View>
          <Text style={styles.brand}>RestroManager</Text>
          <Text style={styles.tagline}>Precision management for modern dining.</Text>
        </View>

        <View style={styles.card}>
          <View>
            <Text style={styles.title}>Welcome Back</Text>
            <Text style={styles.subtitle}>Please enter your credentials to access the dashboard.</Text>
          </View>

          <View style={styles.form}>
            <View onLayout={(event) => (fieldPositions.current.email = event.nativeEvent.layout.y)}>
              <AppTextInput
                autoCapitalize="none"
                autoCorrect={false}
                keyboardType="email-address"
                label="EMAIL OR USERNAME"
                leftIcon={appIcons.user}
                onChangeText={setEmail}
                onFocus={(event) => onFieldFocus("email", event)}
                placeholder="manager@restro.com"
                value={email}
              />
            </View>
            <View onLayout={(event) => (fieldPositions.current.password = event.nativeEvent.layout.y)}>
              <AppTextInput
                label="PASSWORD"
                leftIcon={appIcons.password}
                onChangeText={setPassword}
                onFocus={(event) => onFieldFocus("password", event)}
                onRightIconPress={() => setIsPasswordVisible((prev) => !prev)}
                placeholder="••••••••"
                rightIcon={isPasswordVisible ? appIcons.eyeOff : appIcons.eye}
                rightIconAccessibilityLabel={isPasswordVisible ? "Hide password" : "Show password"}
                secureTextEntry={!isPasswordVisible}
                value={password}
              />
            </View>
          </View>

          <AppButton
            title="Sign In"
            onPress={() => {
              if (!hasCredentials) {
                return;
              }

              router.push("/webview");
            }}
            trailingIcon={appIcons.signIn}
            trailingIconSet="material-community"
          />

          <View style={styles.social}>
            <View style={styles.dividerRow}>
              <View style={styles.divider} />
              <Text style={styles.dividerText}>OR CONTINUE WITH</Text>
              <View style={styles.divider} />
            </View>
            <View style={styles.socialButtons}>
              <Pressable style={styles.socialButton}>
                <Image contentFit="contain" source={appImages.googleIcon} style={styles.socialIcon} />
                <Text style={styles.socialText}>Google</Text>
              </Pressable>
              <Pressable style={styles.socialButton}>
                <MaterialCommunityIcons color={colors.white} name="apple" size={moderateScale(16)} />
                <Text style={styles.socialText}>Apple</Text>
              </Pressable>
            </View>
          </View>
        </View>

        <Pressable onPress={() => router.push("/signup")} style={styles.footerLink}>
          <Text style={styles.linkText}>
            Don't have an account? <Text style={styles.linkAccent}>Sign Up</Text>
          </Text>
        </Pressable>
      </ScrollView>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  screenContent: {
    paddingTop: 0,
    paddingBottom: 0,
    backgroundColor: colors.background,
  },
  container: {
    flexGrow: 1,
    justifyContent: "space-between",
    paddingTop: verticalScale(10),
    backgroundColor: colors.background,
  },
  brandWrap: {
    alignItems: "center",
    gap: 8,
    marginBottom: verticalScale(14),
  },
  iconFrame: {
    width: moderateScale(46),
    height: moderateScale(46),
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.primarySoft,
  },
  logo: {
    width: moderateScale(22),
    height: moderateScale(22),
  },
  brand: {
    color: colors.primary,
    fontSize: moderateScale(30),
    lineHeight: verticalScale(36),
    fontWeight: "800",
    letterSpacing: -0.3,
  },
  tagline: {
    color: colors.mutedText,
    fontSize: moderateScale(14),
  },
  card: {
    backgroundColor: colors.surfaceCard,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    borderRadius: moderateScale(24),
    padding: moderateScale(22),
    gap: verticalScale(22),
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 14,
    elevation: 2,
  },
  title: {
    color: colors.text,
    fontSize: moderateScale(24),
    lineHeight: verticalScale(32),
  },
  subtitle: {
    marginTop: 4,
    color: colors.mutedText,
    fontSize: moderateScale(14),
    lineHeight: verticalScale(20),
  },
  form: {
    gap: verticalScale(20),
  },
  social: {
    gap: verticalScale(16),
  },
  dividerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: colors.borderMuted,
  },
  dividerText: {
    color: colors.mutedText,
    fontSize: 12,
    fontWeight: "600",
    letterSpacing: 1.2,
  },
  socialButtons: {
    flexDirection: "row",
    gap: spacing.md,
  },
  socialButton: {
    flex: 1,
    height: verticalScale(40),
    borderRadius: radii.sm,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.darkInput,
    flexDirection: "row",
    gap: spacing.sm,
    alignItems: "center",
    justifyContent: "center",
  },
  socialIcon: {
    width: moderateScale(16),
    height: moderateScale(16),
  },
  socialText: {
    color: colors.text,
    fontSize: moderateScale(14),
    fontWeight: "600",
  },
  footerLink: {
    marginTop: verticalScale(12),
    alignSelf: "center",
    paddingVertical: verticalScale(4),
  },
  linkText: {
    color: colors.mutedText,
    textAlign: "center",
    fontSize: moderateScale(14),
    lineHeight: verticalScale(20),
    marginBottom: 2,
  },
  linkAccent: {
    color: colors.primary,
    fontWeight: "700",
  },
});

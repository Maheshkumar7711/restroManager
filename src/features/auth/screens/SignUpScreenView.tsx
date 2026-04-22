import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { useEffect, useRef, useState } from "react";
import {
  Keyboard,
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
import { colors } from "@shared/theme";

export function SignUpScreenView() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const scrollRef = useRef<ScrollView | null>(null);
  const fieldPositions = useRef<Record<string, number>>({});
  const lastFocusedField = useRef<string | null>(null);
  const focusedInputTarget = useRef<unknown>(null);
  const [isKeyboardVisible, setIsKeyboardVisible] = useState(false);
  const [keyboardHeight, setKeyboardHeight] = useState(0);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [fullName, setFullName] = useState("");
  const [restaurant, setRestaurant] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const hasCredentials =
    fullName.trim().length > 0 &&
    restaurant.trim().length > 0 &&
    email.trim().length > 0 &&
    password.trim().length > 0;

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
          styles.scrollContent,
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
        <View style={styles.card}>
          <View style={styles.logoRow}>
            <View style={styles.iconFrame}>
              <Image contentFit="contain" source={appImages.restroAppIcon} style={styles.logo} />
            </View>
            <Text style={styles.brand}>RestroManager</Text>
          </View>

          <View>
            <Text style={styles.title}>Create Account</Text>
            <Text style={styles.subtitle}>Enter your details to start managing your restaurant.</Text>
          </View>

          <View style={styles.form}>
            <View onLayout={(event) => (fieldPositions.current.fullName = event.nativeEvent.layout.y)}>
              <AppTextInput
                autoCapitalize="words"
                label="FULL NAME"
                leftIcon={appIcons.user}
                onChangeText={setFullName}
                onFocus={(event) => onFieldFocus("fullName", event)}
                placeholder="John Doe"
                value={fullName}
              />
            </View>
            <View onLayout={(event) => (fieldPositions.current.restaurant = event.nativeEvent.layout.y)}>
              <AppTextInput
                autoCapitalize="words"
                label="RESTAURANT NAME"
                leftIcon={appIcons.business}
                onChangeText={setRestaurant}
                onFocus={(event) => onFieldFocus("restaurant", event)}
                placeholder="The Silver Bistro"
                value={restaurant}
              />
            </View>
            <View onLayout={(event) => (fieldPositions.current.email = event.nativeEvent.layout.y)}>
              <AppTextInput
                autoCapitalize="none"
                autoCorrect={false}
                keyboardType="email-address"
                label="EMAIL ADDRESS"
                leftIcon={appIcons.email}
                onChangeText={setEmail}
                onFocus={(event) => onFieldFocus("email", event)}
                placeholder="manager@restaurant.com"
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
            <AppButton
              title="Create Account"
              onPress={() => {
                if (!hasCredentials) {
                  return;
                }

                router.push("/webview");
              }}
              trailingIcon={appIcons.forward}
            />
          </View>

          <Pressable onPress={() => router.replace("/signin")}>
            <Text style={styles.linkText}>
              Already have an account? <Text style={styles.linkAccent}>Sign In</Text>
            </Text>
          </Pressable>

          <View style={styles.legalBlock}>
            <Text style={styles.legalText}>
              By signing up, you agree to RestroManager's Terms of Service & Privacy Policy
            </Text>
          </View>
        </View>
      </ScrollView>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  screenContent: {
    paddingTop: 0,
    paddingBottom: 0,
    backgroundColor: colors.backgroundBlue,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: "flex-start",
    paddingTop: verticalScale(8),
  },
  card: {
    width: "100%",
    alignSelf: "center",
    backgroundColor: colors.surfaceCard,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    borderRadius: moderateScale(24),
    padding: moderateScale(18),
    gap: verticalScale(14),
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 14,
    elevation: 2,
  },
  logoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: moderateScale(12),
  },
  iconFrame: {
    width: moderateScale(40),
    height: moderateScale(40),
    borderRadius: moderateScale(8),
    backgroundColor: colors.primarySoft,
    alignItems: "center",
    justifyContent: "center",
  },
  logo: {
    width: moderateScale(18),
    height: moderateScale(18),
  },
  brand: {
    color: colors.primary,
    fontSize: moderateScale(22),
    fontWeight: "700",
  },
  title: {
    color: colors.text,
    fontSize: moderateScale(22),
    fontWeight: "700",
  },
  subtitle: {
    marginTop: verticalScale(4),
    color: colors.mutedText,
    fontSize: moderateScale(14),
    lineHeight: verticalScale(18),
  },
  form: {
    gap: verticalScale(12),
  },
  linkText: {
    color: colors.mutedText,
    textAlign: "center",
    fontSize: moderateScale(15),
    lineHeight: verticalScale(22),
  },
  linkAccent: {
    color: colors.primaryLink,
    fontWeight: "700",
  },
  legalBlock: {
    borderTopWidth: 1,
    borderTopColor: colors.borderSubtle,
    paddingTop: verticalScale(11),
    alignItems: "center",
  },
  legalText: {
    color: colors.placeholder,
    opacity: 0.6,
    fontSize: moderateScale(12),
    lineHeight: verticalScale(19),
    textAlign: "center",
    fontWeight: "600",
    maxWidth: 240,
  },
});

import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, TextInput, TextInputProps, View } from "react-native";

import { colors, radii, spacing } from "@/src/shared/theme";

type AppTextInputProps = Readonly<
  {
    label?: string;
    leftIcon?: keyof typeof Ionicons.glyphMap;
    rightIcon?: keyof typeof Ionicons.glyphMap;
    onRightIconPress?: () => void;
    rightIconAccessibilityLabel?: string;
    variant?: "default" | "dark";
  } & TextInputProps
>;

export function AppTextInput({
  label,
  leftIcon,
  rightIcon,
  onRightIconPress,
  rightIconAccessibilityLabel,
  variant = "default",
  ...rest
}: AppTextInputProps) {
  return (
    <View style={styles.wrapper}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      <View style={[styles.inputShell, variant === "dark" && styles.darkInputShell]}>
        {leftIcon ? <Ionicons color={colors.placeholder} name={leftIcon} size={18} /> : null}
        <TextInput
          placeholderTextColor={variant === "dark" ? colors.darkPlaceholder : colors.placeholder}
          style={[styles.input, variant === "dark" && styles.darkInput]}
          selectionColor={colors.primary}
          {...rest}
        />
        {rightIcon ? (
          onRightIconPress ? (
            <Pressable
              accessibilityLabel={rightIconAccessibilityLabel}
              hitSlop={6}
              onPress={onRightIconPress}
              style={styles.rightIconButton}
            >
              <Ionicons color={colors.placeholder} name={rightIcon} size={20} />
            </Pressable>
          ) : (
            <Ionicons color={colors.placeholder} name={rightIcon} size={20} />
          )
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: spacing.sm,
  },
  label: {
    color: colors.mutedText,
    fontSize: 12,
    fontWeight: "600",
    letterSpacing: 1.1,
  },
  inputShell: {
    minHeight: 52,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.inputSurface,
    paddingHorizontal: spacing.md,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
  darkInputShell: {
    borderRadius: radii.sm,
    backgroundColor: colors.darkInput,
  },
  input: {
    flex: 1,
    color: colors.text,
    fontSize: 16,
    paddingVertical: spacing.sm,
  },
  darkInput: {
    color: colors.darkPlaceholder,
  },
  rightIconButton: {
    alignItems: "center",
    justifyContent: "center",
  },
});

import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { colors, radii, spacing, typography } from "@/src/shared/theme";

type AppButtonProps = Readonly<{
  title: string;
  onPress: () => void;
  variant?: "primary" | "secondary";
  trailingIcon?: string;
  trailingIconSet?: "ionicons" | "material-community";
}>;

export function AppButton({
  title,
  onPress,
  variant = "primary",
  trailingIcon,
  trailingIconSet = "ionicons",
}: AppButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        variant === "primary" ? styles.primary : styles.secondary,
        pressed && (variant === "primary" ? styles.primaryPressed : styles.secondaryPressed),
      ]}
    >
      <View style={styles.row}>
        <Text style={[styles.text, variant === "secondary" && styles.secondaryText]}>{title}</Text>
        {trailingIcon
          ? trailingIconSet === "material-community"
            ? (
              <MaterialCommunityIcons
                color={variant === "primary" ? colors.primaryIcon : colors.text}
                name={trailingIcon as keyof typeof MaterialCommunityIcons.glyphMap}
                size={18}
                style={styles.icon}
              />
            )
            : (
              <Ionicons
                color={variant === "primary" ? colors.primaryIcon : colors.text}
                name={trailingIcon as keyof typeof Ionicons.glyphMap}
                size={18}
                style={styles.icon}
              />
            )
          : null}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: 56,
    borderRadius: radii.md,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: spacing.lg,
  },
  primary: {
    backgroundColor: colors.primary,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 6,
  },
  primaryPressed: {
    backgroundColor: colors.primaryPressed,
  },
  secondary: {
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  secondaryPressed: {
    opacity: 0.85,
  },
  text: {
    color: colors.darkInput,
    fontSize: typography.button,
    fontWeight: "700",
  },
  secondaryText: {
    color: colors.text,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
  },
  icon: {
    marginTop: 1,
  },
});

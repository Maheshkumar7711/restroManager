import { ComponentType, useMemo, useState } from "react";
import { ActivityIndicator, Pressable, StyleSheet, Text, TurboModuleRegistry, View } from "react-native";
import { useRouter } from "expo-router";

import { AppScreen } from "@shared/components";
import { colors, radii, spacing, typography } from "@shared/theme";

const DEFAULT_URL = "https://expo.dev";

export function AppWebViewScreenView() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const hasNativeWebViewModule = Boolean(
    TurboModuleRegistry.get("RNCWebViewModule") || TurboModuleRegistry.get("RNCWebView")
  );
  const WebViewComponent = useMemo(() => {
    if (!hasNativeWebViewModule) {
      return null;
    }

    try {
      return require("react-native-webview").WebView as ComponentType<{
        source: { uri: string };
        onLoadEnd?: () => void;
        startInLoadingState?: boolean;
        style?: object;
      }>;
    } catch {
      return null;
    }
  }, [hasNativeWebViewModule]);

  return (
    <AppScreen>
      <View style={styles.container}>
        <View style={styles.header}>
          <View>
            <Text style={styles.title}>Restaurant Portal</Text>
            <Text style={styles.subtitle}>React Native WebView integration</Text>
          </View>
          <Pressable onPress={() => router.replace("/signin")} style={styles.closeButton}>
            <Text style={styles.closeButtonText}>Close</Text>
          </Pressable>
        </View>

        <View style={styles.webviewContainer}>
          {WebViewComponent ? (
            <WebViewComponent
              source={{ uri: DEFAULT_URL }}
              onLoadEnd={() => setLoading(false)}
              startInLoadingState
              style={styles.webview}
            />
          ) : (
            <View style={styles.missingModule}>
              <Text style={styles.missingTitle}>WebView native module not found</Text>
              <Text style={styles.missingText}>
                Rebuild Android app once so `react-native-webview` is included in the native binary.
              </Text>
            </View>
          )}
          {loading && (
            <View style={styles.loaderOverlay}>
              <ActivityIndicator size="large" color={colors.primary} />
            </View>
          )}
        </View>
      </View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: spacing.md,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: spacing.sm,
  },
  title: {
    color: colors.text,
    fontSize: 20,
    fontWeight: "800",
  },
  subtitle: {
    color: colors.mutedText,
    fontSize: typography.label,
    marginTop: spacing.xs,
  },
  closeButton: {
    borderRadius: radii.full,
    backgroundColor: colors.darkInput,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  closeButtonText: {
    color: colors.text,
    fontSize: typography.label,
    fontWeight: "700",
  },
  webviewContainer: {
    flex: 1,
    borderRadius: 12,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: colors.border,
  },
  webview: {
    flex: 1,
    backgroundColor: colors.white,
  },
  loaderOverlay: {
    ...StyleSheet.absoluteFillObject,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.overlay,
  },
  missingModule: {
    flex: 1,
    backgroundColor: colors.darkInput,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: spacing.lg,
    gap: spacing.sm,
  },
  missingTitle: {
    color: colors.text,
    fontSize: 16,
    fontWeight: "700",
    textAlign: "center",
  },
  missingText: {
    color: colors.mutedText,
    fontSize: typography.label,
    textAlign: "center",
    lineHeight: 20,
  },
});

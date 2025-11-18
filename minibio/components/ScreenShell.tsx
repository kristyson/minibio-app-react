import { ReactNode } from 'react';
import { SafeAreaView, ScrollView, StyleSheet, View, ViewStyle } from 'react-native';
import { CARD_SHADOW, COLORS, RADIUS, SPACING } from '../constants/design';
import { StatusBar } from 'expo-status-bar';

interface ScreenShellProps {
  children: ReactNode;
}

type ScreenShellStyles = {
  safeArea: ViewStyle;
  scrollContainer: ViewStyle;
  card: ViewStyle & { boxShadow?: string };
};

export function ScreenShell({ children }: ScreenShellProps) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="light" />
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.card}>{children}</View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create<ScreenShellStyles>({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.appBg,
  },
  scrollContainer: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingVertical: 32,
    alignItems: 'center',
  },
  card: {
    width: '100%',
    maxWidth: 780,
    backgroundColor: COLORS.cardBg,
    borderRadius: RADIUS.lg,
    padding: SPACING.xl,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...CARD_SHADOW,
  },
});

import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors } from '@/src/theme';

export function ScreenShell({ children, edges = true }: React.PropsWithChildren<{ edges?: boolean }>) {
  const insets = useSafeAreaInsets();
  return (
    <View style={styles.root}>
      <View style={[styles.glow, styles.glowOne]} />
      <View style={[styles.glow, styles.glowTwo]} />
      <View style={[styles.content, edges && { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
        {children}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.cream },
  content: { flex: 1 },
  glow: { position: 'absolute', borderRadius: 999, opacity: 0.34 },
  glowOne: { width: 260, height: 260, backgroundColor: '#CBEBDD', top: -100, left: -100 },
  glowTwo: { width: 220, height: 220, backgroundColor: '#FFD3B2', bottom: -70, right: -80 },
});

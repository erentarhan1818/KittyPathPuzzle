import { router, usePathname } from 'expo-router';
import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, { FadeIn, FadeInDown, ZoomIn } from 'react-native-reanimated';

import { ScreenShell } from '@/src/components/screen-shell';
import { useGame } from '@/src/storage/game-store';
import { colors, radius } from '@/src/theme';

export function SplashScreen() {
  const { hydrated, t } = useGame();
  const pathname = usePathname();

  useEffect(() => {
    if (!hydrated || pathname !== '/') return;
    const timer = setTimeout(() => router.replace('/home'), 900);
    return () => clearTimeout(timer);
  }, [hydrated, pathname]);

  return (
    <ScreenShell>
      <View style={styles.content}>
        <Animated.View entering={ZoomIn.springify().damping(14)} style={styles.mark}>
          <Text style={styles.cat}>😺</Text>
          <Text style={styles.paw}>🐾</Text>
        </Animated.View>
        <Animated.View entering={FadeInDown.delay(140).duration(420)} style={styles.logo}>
          <Text selectable style={styles.logoTop}>KEDİ</Text>
          <Text selectable style={styles.logoBottom}>YOLUNU BUL</Text>
        </Animated.View>
        <Animated.Text entering={FadeIn.delay(300)} style={styles.tagline}>{t('tagline')}</Animated.Text>
        <View style={styles.loader}><Animated.View entering={FadeIn.delay(500)} style={styles.loaderFill} /></View>
      </View>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  content: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 30, gap: 22 },
  mark: { width: 150, height: 150, borderRadius: radius.large, backgroundColor: '#FFF0C5', borderWidth: 3, borderColor: colors.white, alignItems: 'center', justifyContent: 'center', transform: [{ rotate: '-3deg' }], boxShadow: `0 18px 34px ${colors.shadow}` },
  cat: { fontSize: 82 },
  paw: { position: 'absolute', right: 9, bottom: 7, fontSize: 30 },
  logo: { alignItems: 'center' },
  logoTop: { color: colors.orange, fontSize: 52, lineHeight: 52, fontWeight: '900', letterSpacing: 2 },
  logoBottom: { color: colors.blueDark, fontSize: 27, lineHeight: 31, fontWeight: '900' },
  tagline: { color: colors.inkSoft, fontSize: 15, fontWeight: '800' },
  loader: { width: 150, height: 8, borderRadius: 99, backgroundColor: '#E8D8BE', overflow: 'hidden' },
  loaderFill: { width: '75%', height: '100%', borderRadius: 99, backgroundColor: colors.orange },
});

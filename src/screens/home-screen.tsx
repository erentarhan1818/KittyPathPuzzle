import { Image } from 'expo-image';
import { router } from 'expo-router';
import React from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';

import { GameButton } from '@/src/components/game-button';
import { AdBannerPlaceholder, CoinPill } from '@/src/components/game-ui';
import { ScreenShell } from '@/src/components/screen-shell';
import { useResetWebScroll } from '@/src/components/use-reset-web-scroll';
import { useGame } from '@/src/storage/game-store';
import { colors, radius } from '@/src/theme';

export function HomeScreen() {
  useResetWebScroll();
  const { state, t, claimDailyReward } = useGame();
  const currentLevel = Math.min(240, state.unlockedLevel);

  const dailyReward = () => {
    const claimed = claimDailyReward();
    Alert.alert(claimed ? t('rewardClaimed') : t('dailyReward'), claimed ? '🐾 +50' : t('soon'));
  };

  return (
    <ScreenShell>
      <ScrollView contentInsetAdjustmentBehavior="automatic" showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        <Animated.View entering={FadeInDown.duration(350)} style={styles.topLine}>
          <View style={styles.offlinePill}><Text style={styles.offlineText}>● {t('offline')}</Text></View>
          <CoinPill />
        </Animated.View>

        <Animated.View entering={FadeInUp.duration(430)} style={styles.logoWrap}>
          <Text selectable style={styles.logoTop}>KEDİ</Text>
          <Text selectable style={styles.logoBottom}>YOLUNU BUL</Text>
          <View style={styles.levelRibbon}><Text style={styles.levelRibbonText}>{t('chapters')}</Text></View>
        </Animated.View>

        <View style={styles.heroCard}>
          <Image source={require('@/assets/images/kitty-hero.png')} style={styles.heroImage} contentFit="cover" transition={250} />
          <View style={styles.heroShade} />
          <View style={styles.heroCopy}>
            <Text selectable style={styles.heroTitle}>{t('tagline')}</Text>
            <Text selectable style={styles.heroSub}>{t('level')} {currentLevel} · ★ {Object.keys(state.completed).length}/240</Text>
          </View>
        </View>

        <View style={styles.actions}>
          <GameButton label={t('play')} icon="🐾" onPress={() => router.push({ pathname: '/game/[level]', params: { level: currentLevel } })} />
          <GameButton label={t('levels')} icon="★" tone="cream" onPress={() => router.push('/levels')} />
          <GameButton label={t('dailyReward')} icon="🎁" tone="cream" compact onPress={dailyReward} />
        </View>

        <View style={styles.menuCard}>
          <MenuItem icon="⚙" label={t('settings')} onPress={() => router.push('/settings')} />
          <View style={styles.menuDivider} />
          <MenuItem icon="🏆" label={`${Object.keys(state.completed).length}/240`} onPress={() => router.push('/levels')} />
          <View style={styles.menuDivider} />
          <MenuItem icon="♡" label="3/3" />
          <View style={styles.menuDivider} />
          <MenuItem icon="🐾" label={`${state.coins}`} />
        </View>
        <AdBannerPlaceholder />
      </ScrollView>
    </ScreenShell>
  );
}

function MenuItem({ icon, label, onPress }: { icon: string; label: string; onPress?: () => void }) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={({ pressed }) => [styles.menuItem, pressed && styles.menuPressed]}>
      <Text style={styles.menuIcon}>{icon}</Text>
      <Text selectable style={styles.menuLabel}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  scroll: { padding: 18, paddingBottom: 24, gap: 16 },
  topLine: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  offlinePill: { borderRadius: radius.pill, backgroundColor: 'rgba(255,255,255,0.62)', paddingHorizontal: 12, paddingVertical: 8 },
  offlineText: { color: colors.mintDark, fontSize: 11, fontWeight: '900' },
  logoWrap: { alignItems: 'center', paddingTop: 2 },
  logoTop: { color: colors.orange, fontSize: 48, lineHeight: 48, fontWeight: '900', letterSpacing: 2, textShadowColor: '#B95E19', textShadowRadius: 0, textShadowOffset: { width: 0, height: 3 } },
  logoBottom: { color: colors.blueDark, fontSize: 27, lineHeight: 31, fontWeight: '900', letterSpacing: 0.5 },
  levelRibbon: { marginTop: 5, paddingHorizontal: 18, paddingVertical: 6, borderRadius: radius.pill, backgroundColor: colors.coral, transform: [{ rotate: '-1deg' }] },
  levelRibbonText: { color: colors.white, fontSize: 13, fontWeight: '900', letterSpacing: 0.8 },
  heroCard: { height: 300, borderRadius: radius.large, borderCurve: 'continuous', overflow: 'hidden', borderWidth: 3, borderColor: '#FFFDF7', boxShadow: `0 14px 28px ${colors.shadow}` },
  heroImage: { width: '100%', height: '100%' },
  heroShade: { position: 'absolute', left: 0, right: 0, bottom: 0, height: 94, backgroundColor: 'rgba(69,36,16,0.34)' },
  heroCopy: { position: 'absolute', left: 18, right: 18, bottom: 15 },
  heroTitle: { color: colors.white, fontSize: 19, fontWeight: '900' },
  heroSub: { color: '#FFF1D1', fontSize: 13, fontWeight: '700', paddingTop: 4 },
  actions: { gap: 12 },
  menuCard: { minHeight: 74, flexDirection: 'row', borderRadius: radius.medium, borderCurve: 'continuous', backgroundColor: 'rgba(255,255,255,0.7)', borderWidth: 1, borderColor: '#E9D1A9', alignItems: 'stretch' },
  menuItem: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 3 },
  menuPressed: { opacity: 0.55 },
  menuIcon: { color: colors.ink, fontSize: 22, fontWeight: '900' },
  menuLabel: { color: colors.inkSoft, fontSize: 10, fontWeight: '900' },
  menuDivider: { width: 1, marginVertical: 13, backgroundColor: '#E8D8BF' },
});

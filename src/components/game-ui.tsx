import { router } from 'expo-router';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useGame } from '@/src/storage/game-store';
import { colors, radius } from '@/src/theme';

export function CoinPill({ amount }: { amount?: number }) {
  const { state } = useGame();
  return (
    <View style={styles.coinPill}>
      <Text style={styles.coinIcon}>🐾</Text>
      <Text selectable style={styles.coinText}>{amount ?? state.coins}</Text>
    </View>
  );
}

export function Hearts({ count }: { count: number }) {
  return (
    <View style={styles.hearts} accessibilityLabel={`${count} lives`}>
      {[0, 1, 2].map((heart) => (
        <Text key={heart} style={[styles.heart, heart >= count && styles.emptyHeart]}>♥</Text>
      ))}
    </View>
  );
}

export function RoundIconButton({ icon, label, onPress }: { icon: string; label: string; onPress?: () => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={({ pressed }) => [styles.roundButton, pressed && styles.roundPressed]}>
      <Text style={styles.roundIcon}>{icon}</Text>
    </Pressable>
  );
}

export function TopBar({ title, right }: { title: string; right?: React.ReactNode }) {
  return (
    <View style={styles.topBar}>
      <RoundIconButton icon="‹" label="Back" onPress={() => router.back()} />
      <Text selectable style={styles.title}>{title}</Text>
      <View style={styles.rightSlot}>{right}</View>
    </View>
  );
}

export function AdBannerPlaceholder() {
  const { t } = useGame();
  return (
    <View style={styles.adBanner}>
      <Text style={styles.adText}>AD · {t('adSpace')}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  coinPill: {
    minHeight: 38,
    paddingHorizontal: 12,
    borderRadius: radius.pill,
    backgroundColor: '#FFF0B8',
    borderWidth: 1,
    borderColor: '#E8BF4E',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  coinIcon: { fontSize: 18 },
  coinText: { color: colors.ink, fontWeight: '900', fontSize: 15, fontVariant: ['tabular-nums'] },
  hearts: { flexDirection: 'row', gap: 5 },
  heart: { color: colors.red, fontSize: 27 },
  emptyHeart: { color: '#E2D5C5' },
  roundButton: {
    width: 46,
    height: 46,
    borderRadius: 15,
    backgroundColor: '#FFF3D5',
    borderWidth: 1.5,
    borderColor: '#DCA969',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: `0 4px 0 ${colors.shadow}`,
  },
  roundPressed: { transform: [{ translateY: 2 }], opacity: 0.85 },
  roundIcon: { color: colors.ink, fontSize: 29, fontWeight: '900', lineHeight: 32 },
  topBar: { minHeight: 66, paddingHorizontal: 18, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  title: { color: colors.ink, fontSize: 20, fontWeight: '900', textAlign: 'center', flex: 1 },
  rightSlot: { width: 60, alignItems: 'flex-end' },
  adBanner: {
    height: 34,
    marginHorizontal: 18,
    borderRadius: 10,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#DCCBAF',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.45)',
  },
  adText: { color: '#A88F70', fontSize: 10, fontWeight: '800', letterSpacing: 0.8 },
});

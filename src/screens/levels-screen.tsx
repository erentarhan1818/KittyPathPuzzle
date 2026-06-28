import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { Alert, FlatList, Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';

import { CoinPill, TopBar } from '@/src/components/game-ui';
import { ScreenShell } from '@/src/components/screen-shell';
import { useResetWebScroll } from '@/src/components/use-reset-web-scroll';
import { difficultyRange, getDifficulty } from '@/src/game/level-generator';
import type { Difficulty } from '@/src/game/types';
import { useGame } from '@/src/storage/game-store';
import { colors, radius } from '@/src/theme';

const difficulties: Difficulty[] = ['easy', 'normal', 'hard', 'expert'];

export function LevelsScreen() {
  useResetWebScroll();
  const { width } = useWindowDimensions();
  const { state, t } = useGame();
  const [selected, setSelected] = useState<Difficulty>(getDifficulty(state.unlockedLevel));
  const columns = width >= 390 ? 5 : 4;
  const [from, to] = difficultyRange(selected);
  const levels = useMemo(() => Array.from({ length: to - from + 1 }, (_, index) => from + index), [from, to]);
  const completedCount = Object.keys(state.completed).length;

  const openLevel = (level: number) => {
    if (level > state.unlockedLevel) {
      Alert.alert(t('locked'));
      return;
    }
    if (process.env.EXPO_OS === 'ios' && state.settings.vibration) Haptics.selectionAsync();
    router.push({ pathname: '/game/[level]', params: { level } });
  };

  return (
    <ScreenShell>
      <TopBar title={t('levels')} right={<CoinPill />} />
      <View style={styles.tabs}>
        {difficulties.map((difficulty) => (
          <Pressable
            key={difficulty}
            accessibilityRole="tab"
            accessibilityState={{ selected: selected === difficulty }}
            onPress={() => setSelected(difficulty)}
            style={[styles.tab, selected === difficulty && styles.selectedTab, { backgroundColor: tabColor(difficulty, selected === difficulty) }]}>
            <Text style={[styles.tabText, selected === difficulty && styles.selectedTabText]}>{t(difficulty)}</Text>
          </Pressable>
        ))}
      </View>
      <FlatList
        key={`${selected}-${columns}`}
        data={levels}
        numColumns={columns}
        contentInsetAdjustmentBehavior="automatic"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.list}
        columnWrapperStyle={styles.row}
        renderItem={({ item }) => {
          const stars = state.completed[item] ?? 0;
          const locked = item > state.unlockedLevel;
          const current = item === state.unlockedLevel;
          return (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`${t('level')} ${item}`}
              onPress={() => openLevel(item)}
              style={({ pressed }) => [styles.levelCard, current && styles.currentCard, locked && styles.lockedCard, pressed && styles.pressedCard]}>
              <Text selectable style={[styles.levelNumber, locked && styles.lockedText]}>{locked ? '🔒' : item}</Text>
              <Text style={styles.levelStars}>{locked ? '· · ·' : [0, 1, 2].map((star) => (star < stars ? '★' : '☆')).join('')}</Text>
            </Pressable>
          );
        }}
        ListFooterComponent={(
          <View style={styles.progressCard}>
            <View style={styles.progressCopy}>
              <Text selectable style={styles.progressTitle}>{t('progress')}</Text>
              <Text selectable style={styles.progressValue}>★ {completedCount} / 240</Text>
            </View>
            <View style={styles.track}><View style={[styles.fill, { width: `${(completedCount / 240) * 100}%` }]} /></View>
            <Text style={styles.footerCat}>😺🧶</Text>
          </View>
        )}
      />
    </ScreenShell>
  );
}

function tabColor(difficulty: Difficulty, active: boolean) {
  if (!active) return '#F2E7D4';
  if (difficulty === 'easy') return '#81CD79';
  if (difficulty === 'normal') return '#69A9D4';
  if (difficulty === 'hard') return '#EE7C70';
  return '#A98ACF';
}

const styles = StyleSheet.create({
  tabs: { paddingHorizontal: 16, paddingBottom: 12, flexDirection: 'row', gap: 7 },
  tab: { flex: 1, minHeight: 44, borderRadius: 14, borderWidth: 1, borderColor: '#DBC6A4', alignItems: 'center', justifyContent: 'center' },
  selectedTab: { boxShadow: `0 4px 0 ${colors.shadow}`, borderColor: 'rgba(255,255,255,0.7)' },
  tabText: { color: colors.inkSoft, fontSize: 12, fontWeight: '900' },
  selectedTabText: { color: colors.white },
  list: { paddingHorizontal: 16, paddingBottom: 28, gap: 10 },
  row: { gap: 9 },
  levelCard: { flex: 1, aspectRatio: 0.86, borderRadius: radius.small, backgroundColor: colors.card, borderWidth: 1.5, borderColor: '#E6C995', alignItems: 'center', justifyContent: 'center', gap: 7, boxShadow: `0 4px 0 ${colors.shadow}` },
  currentCard: { borderColor: colors.blue, borderWidth: 3 },
  lockedCard: { backgroundColor: '#F1E8D8', borderColor: '#DDCFBA' },
  pressedCard: { transform: [{ translateY: 2 }], opacity: 0.8 },
  levelNumber: { color: colors.ink, fontSize: 19, fontWeight: '900', fontVariant: ['tabular-nums'] },
  lockedText: { fontSize: 14, opacity: 0.55 },
  levelStars: { color: colors.orange, fontSize: 11, fontWeight: '900', letterSpacing: -1 },
  progressCard: { minHeight: 130, marginTop: 14, borderRadius: radius.large, backgroundColor: '#FFF0D4', borderWidth: 1, borderColor: '#E8CEA4', padding: 18, justifyContent: 'center', gap: 10, overflow: 'hidden' },
  progressCopy: { flexDirection: 'row', justifyContent: 'space-between', paddingRight: 58 },
  progressTitle: { color: colors.ink, fontSize: 16, fontWeight: '900' },
  progressValue: { color: colors.orangeDark, fontSize: 15, fontWeight: '900' },
  track: { height: 10, marginRight: 58, borderRadius: 99, backgroundColor: '#E6D3B5', overflow: 'hidden' },
  fill: { height: '100%', minWidth: 3, borderRadius: 99, backgroundColor: colors.orange },
  footerCat: { position: 'absolute', right: 10, bottom: 13, fontSize: 38 },
});

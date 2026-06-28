import * as Haptics from 'expo-haptics';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { HintModal, LevelCompleteModal, OutOfLivesModal } from '@/src/components/game-modals';
import { AdBannerPlaceholder, CoinPill, Hearts, RoundIconButton } from '@/src/components/game-ui';
import { PuzzleBoard } from '@/src/components/puzzle-board';
import { ScreenShell } from '@/src/components/screen-shell';
import { useResetWebScroll } from '@/src/components/use-reset-web-scroll';
import { generateLevel, TOTAL_LEVELS } from '@/src/game/level-generator';
import type { Cell } from '@/src/game/types';
import { useGame } from '@/src/storage/game-store';
import { colors, radius } from '@/src/theme';

export function GameScreen() {
  const params = useLocalSearchParams<{ level: string }>();
  const levelId = Math.min(TOTAL_LEVELS, Math.max(1, Number(params.level) || 1));
  useResetWebScroll(levelId);
  const level = useMemo(() => generateLevel(levelId), [levelId]);
  const { state, t, completeLevel, spendCoins, addCoins } = useGame();
  const [hearts, setHearts] = useState(3);
  const [progress, setProgress] = useState(0);
  const [shakeSignal, setShakeSignal] = useState(0);
  const [hintIndex, setHintIndex] = useState<number>();
  const [hintVisible, setHintVisible] = useState(false);
  const [completeVisible, setCompleteVisible] = useState(false);
  const [outOfLives, setOutOfLives] = useState(false);
  const [doubled, setDoubled] = useState(false);
  const stars = hearts === 3 ? 3 : hearts === 2 ? 2 : 1;

  const vibrate = (type: 'success' | 'error' | 'tap') => {
    if (process.env.EXPO_OS !== 'ios' || !state.settings.vibration) return;
    if (type === 'tap') Haptics.selectionAsync();
    else Haptics.notificationAsync(type === 'success' ? Haptics.NotificationFeedbackType.Success : Haptics.NotificationFeedbackType.Error);
  };

  const handleCellPress = (cell: Cell) => {
    if (completeVisible || outOfLives) return;
    const expected = progress + 1;
    if (cell.pathIndex === expected) {
      vibrate('tap');
      setProgress(expected);
      setHintIndex(undefined);
      if (expected === level.path.length - 1) {
        vibrate('success');
        completeLevel(levelId, stars, level.reward);
        setCompleteVisible(true);
      }
      return;
    }

    vibrate('error');
    const nextHearts = hearts - 1;
    setHearts(nextHearts);
    setShakeSignal((value) => value + 1);
    if (nextHearts <= 0) setOutOfLives(true);
  };

  const restart = () => {
    setHearts(3);
    setProgress(0);
    setHintIndex(undefined);
    setOutOfLives(false);
    setCompleteVisible(false);
    setDoubled(false);
  };

  const revealHint = () => {
    setHintVisible(false);
    setHintIndex(Math.min(level.path.length - 1, progress + 1));
  };

  const useCoinHint = () => {
    if (state.coins < 50) {
      Alert.alert(t('notEnoughCoins'));
      return;
    }
    spendCoins(50);
    revealHint();
  };

  const addLife = () => {
    vibrate('success');
    setHearts((value) => Math.min(3, value + 1));
    setOutOfLives(false);
  };

  const nextLevel = () => {
    if (levelId >= TOTAL_LEVELS) {
      router.replace('/levels');
      return;
    }
    router.replace({ pathname: '/game/[level]', params: { level: levelId + 1 } });
  };

  const doubleReward = () => {
    if (doubled) return;
    addCoins(level.reward);
    setDoubled(true);
  };

  return (
    <ScreenShell>
      <ScrollView contentInsetAdjustmentBehavior="automatic" showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        <View style={styles.header}>
          <RoundIconButton icon="‹" label="Back" onPress={() => router.back()} />
          <View style={styles.headerTitle}>
            <Text selectable style={styles.levelTitle}>{levelId}. {t('level')}</Text>
            <View style={[styles.difficulty, { backgroundColor: difficultyColor(level.difficulty) }]}>
              <Text style={styles.difficultyText}>{t(level.difficulty)}</Text>
            </View>
          </View>
          <RoundIconButton icon="⚙" label={t('settings')} onPress={() => router.push('/settings')} />
        </View>

        <View style={styles.stats}>
          <Hearts count={hearts} />
          <CoinPill />
        </View>

        <PuzzleBoard level={level} progress={progress} shakeSignal={shakeSignal} hintIndex={hintIndex} onCellPress={handleCellPress} />

        <View style={styles.stepPill}>
          <Text selectable style={styles.stepText}>🐾 {progress + 1} / {level.path.length}</Text>
          <View style={styles.stepTrack}><View style={[styles.stepFill, { width: `${((progress + 1) / level.path.length) * 100}%` }]} /></View>
        </View>

        <View style={styles.actionRow}>
          <ActionButton icon="💡" label={t('hint')} tone="#FFE0A1" onPress={() => setHintVisible(true)} />
          <ActionButton icon="↻" label={t('restart')} tone="#C6ACE5" onPress={restart} />
          <ActionButton icon="♥+" label={t('extraLife')} tone="#A8E598" onPress={addLife} />
        </View>
        <AdBannerPlaceholder />
      </ScrollView>

      <HintModal visible={hintVisible} onClose={() => setHintVisible(false)} onWatch={revealHint} onCoins={useCoinHint} />
      <OutOfLivesModal visible={outOfLives} onRetry={restart} onHome={() => router.replace('/home')} />
      <LevelCompleteModal
        visible={completeVisible}
        stars={stars}
        reward={level.reward}
        doubled={doubled}
        onNext={nextLevel}
        onHome={() => router.replace('/home')}
        onDouble={doubleReward}
      />
    </ScreenShell>
  );
}

function ActionButton({ icon, label, tone, onPress }: { icon: string; label: string; tone: string; onPress: () => void }) {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={label} onPress={onPress} style={({ pressed }) => [styles.action, pressed && styles.actionPressed]}>
      <View style={[styles.actionIconWrap, { backgroundColor: tone }]}><Text style={styles.actionIcon}>{icon}</Text></View>
      <Text style={styles.actionLabel} numberOfLines={2}>{label}</Text>
    </Pressable>
  );
}

function difficultyColor(difficulty: string) {
  if (difficulty === 'easy') return colors.mintDark;
  if (difficulty === 'normal') return colors.blue;
  if (difficulty === 'hard') return colors.coral;
  return '#8E6BB9';
}

const styles = StyleSheet.create({
  scroll: { paddingBottom: 18, gap: 12 },
  header: { minHeight: 62, paddingHorizontal: 17, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  headerTitle: { alignItems: 'center', gap: 4 },
  levelTitle: { color: colors.ink, fontSize: 19, fontWeight: '900' },
  difficulty: { paddingHorizontal: 11, paddingVertical: 3, borderRadius: radius.pill },
  difficultyText: { color: colors.white, fontSize: 10, fontWeight: '900', textTransform: 'uppercase' },
  stats: { paddingHorizontal: 22, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  stepPill: { marginHorizontal: 22, minHeight: 35, paddingHorizontal: 12, borderRadius: radius.pill, backgroundColor: 'rgba(255,255,255,0.72)', flexDirection: 'row', alignItems: 'center', gap: 10 },
  stepText: { color: colors.ink, fontSize: 12, fontWeight: '900', fontVariant: ['tabular-nums'] },
  stepTrack: { height: 7, flex: 1, backgroundColor: '#E7D8C2', borderRadius: 99, overflow: 'hidden' },
  stepFill: { height: '100%', backgroundColor: colors.orange, borderRadius: 99 },
  actionRow: { paddingHorizontal: 16, flexDirection: 'row', gap: 9 },
  action: { flex: 1, minHeight: 91, borderRadius: radius.medium, backgroundColor: 'rgba(255,255,255,0.7)', borderWidth: 1, borderColor: '#E3CBA6', alignItems: 'center', justifyContent: 'center', gap: 5 },
  actionPressed: { transform: [{ translateY: 2 }], opacity: 0.72 },
  actionIconWrap: { minWidth: 48, height: 43, paddingHorizontal: 8, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  actionIcon: { color: colors.ink, fontSize: 22, fontWeight: '900' },
  actionLabel: { color: colors.ink, fontSize: 10, lineHeight: 12, fontWeight: '900', textAlign: 'center' },
});

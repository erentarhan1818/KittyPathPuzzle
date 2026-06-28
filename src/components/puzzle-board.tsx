import React, { useEffect } from 'react';
import { Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSequence, withSpring, withTiming } from 'react-native-reanimated';
import Svg, { Polyline } from 'react-native-svg';

import type { Cell, PuzzleLevel } from '@/src/game/types';
import { colors, radius } from '@/src/theme';

const arrows: Record<Cell['direction'], string> = { up: '↑', right: '→', down: '↓', left: '←' };

export function PuzzleBoard({
  level,
  progress,
  shakeSignal,
  hintIndex,
  onCellPress,
}: {
  level: PuzzleLevel;
  progress: number;
  shakeSignal: number;
  hintIndex?: number;
  onCellPress: (cell: Cell) => void;
}) {
  const { width, height } = useWindowDimensions();
  const boardWidth = Math.min(width - 32, height * 0.49, 500);
  const cellSize = boardWidth / level.size;
  const shake = useSharedValue(0);

  useEffect(() => {
    if (!shakeSignal) return;
    shake.value = withSequence(
      withTiming(-9, { duration: 45 }),
      withTiming(9, { duration: 65 }),
      withTiming(-6, { duration: 55 }),
      withSpring(0),
    );
  }, [shake, shakeSignal]);

  const shakeStyle = useAnimatedStyle(() => ({ transform: [{ translateX: shake.value }] }));
  const completed = level.path.slice(0, progress + 1);
  const points = completed
    .map((point) => `${point.col * cellSize + cellSize / 2},${point.row * cellSize + cellSize / 2}`)
    .join(' ');

  return (
    <Animated.View style={[styles.frame, { width: boardWidth, height: boardWidth }, shakeStyle]}>
      <Svg width={boardWidth} height={boardWidth} style={StyleSheet.absoluteFill} pointerEvents="none">
        {completed.length > 1 ? (
          <>
            <Polyline points={points} fill="none" stroke="#FFD18B" strokeWidth={17} strokeLinecap="round" strokeLinejoin="round" opacity={0.66} />
            <Polyline points={points} fill="none" stroke={colors.orange} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
            <Polyline points={points} fill="none" stroke="#FFF4C2" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" opacity={0.9} />
          </>
        ) : null}
      </Svg>
      <View style={styles.grid}>
        {Array.from({ length: level.size }, (_, row) => (
          <View key={row} style={[styles.gridRow, { height: cellSize }]}>
            {level.cells.slice(row * level.size, (row + 1) * level.size).map((cell) => {
              const isStart = cell.pathIndex === 0;
              const isGoal = cell.pathIndex === level.path.length - 1;
              const isDone = cell.pathIndex >= 0 && cell.pathIndex <= progress;
              const isHint = cell.pathIndex === hintIndex;
              return (
                <Pressable
                  key={`${cell.row}-${cell.col}`}
                  testID={`cell-${cell.row}-${cell.col}`}
                  accessibilityRole="button"
                  accessibilityLabel={isStart ? 'Kitty start' : isGoal ? 'Yarn goal' : arrows[cell.direction]}
                  onPress={() => onCellPress(cell)}
                  style={({ pressed }) => [styles.cell, isDone && styles.doneCell, isHint && styles.hintCell, pressed && styles.pressedCell]}>
                  {isStart ? (
                    <View style={[styles.catBadge, { width: cellSize * 0.62, height: cellSize * 0.62 }]}>
                      <Text style={[styles.catFace, { fontSize: cellSize * 0.17, lineHeight: cellSize * 0.19 }]}>▲  ▲{`\n`}•ᴥ•</Text>
                      <Text style={styles.startArrow}>{arrows[cell.direction]}</Text>
                    </View>
                  ) : (
                    <Text style={[styles.cellSymbol, { fontSize: Math.max(21, cellSize * 0.42) }, !cell.isPath && styles.decoyArrow]}>
                      {isGoal ? '🧶' : arrows[cell.direction]}
                    </Text>
                  )}
                  {isHint ? <View style={styles.hintDot} /> : null}
                </Pressable>
              );
            })}
          </View>
        ))}
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  frame: {
    alignSelf: 'center',
    backgroundColor: '#FFFCF4',
    borderRadius: radius.large,
    borderCurve: 'continuous',
    borderWidth: 2,
    borderColor: '#F0D6AA',
    overflow: 'hidden',
    boxShadow: `0 14px 28px ${colors.shadow}`,
  },
  grid: { flex: 1 },
  gridRow: { flexDirection: 'row' },
  cell: { flex: 1, alignItems: 'center', justifyContent: 'center', borderWidth: 0.6, borderColor: '#EFE3D0' },
  doneCell: { backgroundColor: 'rgba(255, 189, 80, 0.11)' },
  hintCell: { backgroundColor: 'rgba(255, 212, 92, 0.38)', borderColor: colors.orange, borderWidth: 2 },
  pressedCell: { backgroundColor: '#FFF0C8' },
  cellSymbol: { color: '#343448', fontWeight: '900', textAlign: 'center' },
  decoyArrow: { color: '#646076' },
  catBadge: { borderRadius: 16, backgroundColor: '#F7A24B', borderWidth: 2, borderColor: '#D86E2B', alignItems: 'center', justifyContent: 'center' },
  catFace: { color: '#4B2D22', fontWeight: '900', textAlign: 'center' },
  startArrow: { position: 'absolute', right: -7, bottom: -7, width: 22, height: 22, borderRadius: 11, backgroundColor: colors.orange, color: colors.white, fontSize: 16, lineHeight: 20, fontWeight: '900', textAlign: 'center', overflow: 'hidden' },
  hintDot: { position: 'absolute', width: 9, height: 9, borderRadius: 99, backgroundColor: colors.orange, top: 7, right: 7 },
});

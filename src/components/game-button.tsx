import React from 'react';
import { Pressable, StyleSheet, Text, ViewStyle } from 'react-native';

import { colors, radius } from '@/src/theme';

type ButtonTone = 'blue' | 'green' | 'cream' | 'coral' | 'purple';

const tones: Record<ButtonTone, string> = {
  blue: colors.blue,
  green: '#62C653',
  cream: '#FFE9BE',
  coral: '#F06E62',
  purple: '#9A78C7',
};

export function GameButton({
  label,
  icon,
  onPress,
  tone = 'blue',
  disabled = false,
  compact = false,
  style,
}: {
  label: string;
  icon?: string;
  onPress?: () => void;
  tone?: ButtonTone;
  disabled?: boolean;
  compact?: boolean;
  style?: ViewStyle;
}) {
  const lightText = tone !== 'cream';
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: tones[tone] },
        compact && styles.compact,
        style,
        pressed && styles.pressed,
        disabled && styles.disabled,
      ]}>
      {icon ? <Text style={styles.icon}>{icon}</Text> : null}
      <Text style={[styles.label, compact && styles.compactLabel, !lightText && styles.darkLabel]} numberOfLines={1}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 58,
    paddingHorizontal: 20,
    borderRadius: radius.medium,
    borderCurve: 'continuous',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.72)',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 10,
    boxShadow: `0 7px 0 ${colors.shadow}`,
  },
  compact: { minHeight: 48, paddingHorizontal: 14 },
  pressed: { transform: [{ translateY: 3 }], opacity: 0.92 },
  disabled: { opacity: 0.5 },
  icon: { fontSize: 21 },
  label: { color: colors.white, fontSize: 17, fontWeight: '900', letterSpacing: 0.3 },
  compactLabel: { fontSize: 13, letterSpacing: 0 },
  darkLabel: { color: colors.ink },
});

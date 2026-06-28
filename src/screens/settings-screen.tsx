import { router } from 'expo-router';
import React from 'react';
import { Alert, Linking, Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';

import { TopBar } from '@/src/components/game-ui';
import { ScreenShell } from '@/src/components/screen-shell';
import { useResetWebScroll } from '@/src/components/use-reset-web-scroll';
import { useGame } from '@/src/storage/game-store';
import { colors, radius } from '@/src/theme';

export function SettingsScreen() {
  useResetWebScroll();
  const { state, t, updateSettings, resetSettings } = useGame();
  const settings = state.settings;

  return (
    <ScreenShell>
      <TopBar title={t('settings')} />
      <ScrollView contentInsetAdjustmentBehavior="automatic" showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        <View style={styles.card}>
          <SettingSwitch label={t('sound')} value={settings.sound} onChange={(sound) => updateSettings({ sound })} />
          <SettingSwitch label={t('music')} value={settings.music} onChange={(music) => updateSettings({ music })} />
          <SettingSwitch label={t('vibration')} value={settings.vibration} onChange={(vibration) => updateSettings({ vibration })} />
          <SettingLink label={t('language')} value={settings.language === 'tr' ? 'Türkçe' : 'English'} onPress={() => updateSettings({ language: settings.language === 'tr' ? 'en' : 'tr' })} />
          <SettingLink label={t('privacy')} onPress={() => router.push('/privacy')} />
          <SettingLink label={t('contact')} onPress={() => Linking.openURL('mailto:hello@kittypathpuzzle.app')} />
          <SettingLink label={t('defaults')} onPress={() => { resetSettings(); Alert.alert(t('defaults'), '✓'); }} />
        </View>
        <View style={styles.mascotCard}>
          <Text style={styles.mascot}>🐈‍⬛  🧶</Text>
          <Text selectable style={styles.version}>Kitty Path Puzzle · v1.0.0</Text>
          <Text selectable style={styles.offline}>{t('offline')} · AsyncStorage</Text>
        </View>
      </ScrollView>
    </ScreenShell>
  );
}

function SettingSwitch({ label, value, onChange }: { label: string; value: boolean; onChange: (value: boolean) => void }) {
  return (
    <View style={styles.row}>
      <Text selectable style={styles.rowLabel}>{label}</Text>
      <Switch value={value} onValueChange={onChange} trackColor={{ false: '#D8CDBA', true: '#75C97A' }} thumbColor={colors.white} />
    </View>
  );
}

function SettingLink({ label, value, onPress }: { label: string; value?: string; onPress: () => void }) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={({ pressed }) => [styles.row, pressed && styles.pressed]}>
      <Text selectable style={styles.rowLabel}>{label}</Text>
      <View style={styles.linkValue}><Text selectable style={styles.value}>{value}</Text><Text style={styles.chevron}>›</Text></View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  scroll: { padding: 18, paddingBottom: 32, gap: 18 },
  card: { borderRadius: radius.large, borderCurve: 'continuous', backgroundColor: 'rgba(255,255,255,0.72)', borderWidth: 1, borderColor: '#E8D0A8', paddingHorizontal: 14, overflow: 'hidden', boxShadow: `0 12px 26px ${colors.shadow}` },
  row: { minHeight: 62, paddingHorizontal: 4, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderBottomWidth: 1, borderBottomColor: '#EDE1CE' },
  pressed: { opacity: 0.52 },
  rowLabel: { color: colors.ink, fontSize: 15, fontWeight: '800' },
  linkValue: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  value: { color: colors.inkSoft, fontSize: 14, fontWeight: '700' },
  chevron: { color: '#BDA581', fontSize: 29, lineHeight: 30 },
  mascotCard: { minHeight: 180, borderRadius: radius.large, backgroundColor: '#FFF0D5', borderWidth: 1, borderColor: '#E7C99D', alignItems: 'center', justifyContent: 'center', gap: 9 },
  mascot: { fontSize: 62 },
  version: { color: colors.ink, fontSize: 14, fontWeight: '900' },
  offline: { color: colors.inkSoft, fontSize: 11, fontWeight: '700' },
});

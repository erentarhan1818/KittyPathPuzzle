import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { TopBar } from '@/src/components/game-ui';
import { ScreenShell } from '@/src/components/screen-shell';
import { useResetWebScroll } from '@/src/components/use-reset-web-scroll';
import { useGame } from '@/src/storage/game-store';
import { colors, radius } from '@/src/theme';

export function PrivacyScreen() {
  useResetWebScroll();
  const { t } = useGame();
  return (
    <ScreenShell>
      <TopBar title={t('privacyTitle')} />
      <ScrollView contentInsetAdjustmentBehavior="automatic" contentContainerStyle={styles.scroll}>
        <View style={styles.card}>
          <Text style={styles.icon}>🛡️🐾</Text>
          <Text selectable style={styles.title}>{t('privacyTitle')}</Text>
          <Text selectable style={styles.body}>{t('privacyBody')}</Text>
          <View style={styles.note}>
            <Text selectable style={styles.noteText}>✓ {t('offline')} {'\n'}✓ No login / No backend {'\n'}✓ Local progress only</Text>
          </View>
        </View>
      </ScrollView>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  scroll: { padding: 18, paddingBottom: 32 },
  card: { borderRadius: radius.large, borderCurve: 'continuous', backgroundColor: colors.card, borderWidth: 1, borderColor: '#E7CDA5', padding: 24, gap: 18, boxShadow: `0 12px 28px ${colors.shadow}` },
  icon: { fontSize: 52, textAlign: 'center' },
  title: { color: colors.ink, fontSize: 24, fontWeight: '900', textAlign: 'center' },
  body: { color: colors.inkSoft, fontSize: 16, lineHeight: 26, fontWeight: '600' },
  note: { padding: 18, borderRadius: radius.medium, backgroundColor: '#E4F3E6' },
  noteText: { color: '#347448', fontSize: 14, lineHeight: 24, fontWeight: '800' },
});

import React from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeIn, ZoomIn } from 'react-native-reanimated';

import { GameButton } from '@/src/components/game-button';
import { useGame } from '@/src/storage/game-store';
import { colors, radius } from '@/src/theme';

function ModalFrame({ children, visible, onClose }: React.PropsWithChildren<{ visible: boolean; onClose?: () => void }>) {
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Animated.View entering={FadeIn.duration(180)} style={styles.overlay}>
        <Animated.View entering={ZoomIn.springify().damping(15)} style={styles.card}>
          {onClose ? (
            <Pressable accessibilityRole="button" accessibilityLabel="Close" onPress={onClose} style={styles.close}>
              <Text style={styles.closeText}>×</Text>
            </Pressable>
          ) : null}
          {children}
        </Animated.View>
      </Animated.View>
    </Modal>
  );
}

export function LevelCompleteModal({
  visible,
  stars,
  reward,
  doubled,
  onNext,
  onHome,
  onDouble,
}: {
  visible: boolean;
  stars: number;
  reward: number;
  doubled: boolean;
  onNext: () => void;
  onHome: () => void;
  onDouble: () => void;
}) {
  const { t } = useGame();
  return (
    <ModalFrame visible={visible}>
      <View style={styles.confettiRow}><Text>🎊</Text><Text>✨</Text><Text>🎉</Text></View>
      <Text style={styles.stars}>{[0, 1, 2].map((star) => (star < stars ? '★' : '☆')).join(' ')}</Text>
      <Text selectable style={styles.modalTitle}>{t('complete')}</Text>
      <View style={styles.rewardPill}>
        <Text style={styles.rewardLabel}>{t('earned')}</Text>
        <Text selectable style={styles.rewardValue}>🐾 +{reward * (doubled ? 2 : 1)}</Text>
      </View>
      <GameButton label={t('nextLevel')} icon="🐾" tone="green" onPress={onNext} style={styles.fullButton} />
      <View style={styles.buttonRow}>
        <GameButton label={t('home')} icon="⌂" tone="cream" compact onPress={onHome} style={styles.rowButton} />
        <GameButton label={t('doubleReward')} icon="▶" tone="coral" compact disabled={doubled} onPress={onDouble} style={styles.rowButton} />
      </View>
    </ModalFrame>
  );
}

export function HintModal({ visible, onClose, onWatch, onCoins }: { visible: boolean; onClose: () => void; onWatch: () => void; onCoins: () => void }) {
  const { t } = useGame();
  return (
    <ModalFrame visible={visible} onClose={onClose}>
      <Text style={styles.catBubble}>😸💡</Text>
      <Text selectable style={styles.modalTitle}>{t('hintTitle')}</Text>
      <Text selectable style={styles.description}>{t('hintDescription')}</Text>
      <GameButton label={t('watchAd')} icon="▶" tone="green" onPress={onWatch} style={styles.fullButton} />
      <Text style={styles.or}>{t('or')}</Text>
      <GameButton label={t('useCoins')} icon="🐾" tone="blue" onPress={onCoins} style={styles.fullButton} />
    </ModalFrame>
  );
}

export function OutOfLivesModal({ visible, onRetry, onHome }: { visible: boolean; onRetry: () => void; onHome: () => void }) {
  const { t } = useGame();
  return (
    <ModalFrame visible={visible}>
      <Text style={styles.catBubble}>😿</Text>
      <Text selectable style={styles.modalTitle}>{t('outOfLives')}</Text>
      <Text style={styles.description}>♥ ♡ ♡</Text>
      <GameButton label={t('tryAgain')} tone="green" onPress={onRetry} style={styles.fullButton} />
      <GameButton label={t('home')} tone="cream" compact onPress={onHome} style={styles.fullButton} />
    </ModalFrame>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: colors.overlay, padding: 24, alignItems: 'center', justifyContent: 'center' },
  card: {
    width: '100%',
    maxWidth: 430,
    backgroundColor: colors.card,
    borderRadius: radius.large,
    borderCurve: 'continuous',
    borderWidth: 3,
    borderColor: '#F2D8A6',
    padding: 24,
    gap: 16,
    alignItems: 'center',
    boxShadow: '0 22px 44px rgba(35,20,10,0.3)',
  },
  close: { position: 'absolute', right: 12, top: 12, width: 36, height: 36, borderRadius: 18, backgroundColor: '#FFE7BA', alignItems: 'center', justifyContent: 'center', zIndex: 2 },
  closeText: { color: colors.ink, fontSize: 27, fontWeight: '900', lineHeight: 30 },
  confettiRow: { width: '100%', flexDirection: 'row', justifyContent: 'space-around' },
  stars: { color: colors.yellow, fontSize: 42, letterSpacing: 1, textShadowColor: '#D18B21', textShadowRadius: 1, textShadowOffset: { width: 0, height: 2 } },
  modalTitle: { color: colors.ink, fontSize: 26, fontWeight: '900', textAlign: 'center' },
  description: { color: colors.inkSoft, fontSize: 16, fontWeight: '600', textAlign: 'center', lineHeight: 23 },
  catBubble: { fontSize: 54 },
  rewardPill: { width: '100%', minHeight: 58, borderRadius: 17, backgroundColor: '#FFF2CA', paddingHorizontal: 18, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  rewardLabel: { color: colors.inkSoft, fontWeight: '700' },
  rewardValue: { color: colors.orangeDark, fontSize: 20, fontWeight: '900' },
  fullButton: { width: '100%' },
  buttonRow: { width: '100%', flexDirection: 'row', gap: 10 },
  rowButton: { flex: 1 },
  or: { color: colors.inkSoft, fontSize: 13, fontWeight: '900' },
});

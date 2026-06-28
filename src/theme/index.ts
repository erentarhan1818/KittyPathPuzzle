export const colors = {
  cream: '#FFF8E8',
  creamDeep: '#F6E6C8',
  card: '#FFFDF6',
  ink: '#4B2D22',
  inkSoft: '#7A5A49',
  blue: '#2497D0',
  blueDark: '#1373AE',
  mint: '#A8DDBB',
  mintDark: '#4A9E68',
  orange: '#FF9F2D',
  orangeDark: '#E86F22',
  coral: '#F06E62',
  yellow: '#FFD45C',
  red: '#F0525D',
  lavender: '#B89ADF',
  line: '#EAD6B5',
  white: '#FFFFFF',
  locked: '#D9CFBF',
  shadow: 'rgba(89, 54, 31, 0.14)',
  overlay: 'rgba(51, 34, 24, 0.62)',
} as const;

export const radius = {
  small: 12,
  medium: 18,
  large: 28,
  pill: 999,
} as const;

export const type = {
  title: { fontSize: 32, lineHeight: 36, fontWeight: '900' as const },
  heading: { fontSize: 22, lineHeight: 28, fontWeight: '800' as const },
  body: { fontSize: 16, lineHeight: 22, fontWeight: '600' as const },
  label: { fontSize: 14, lineHeight: 18, fontWeight: '800' as const },
};

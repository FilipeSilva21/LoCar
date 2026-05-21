import { colors } from './colors';

export const theme = {
  colors,
  spacing: {
    xs: 4,
    s: 8,
    m: 16,
    l: 24,
    xl: 32,
    xxl: 48,
  },
  borderRadius: {
    s: 4,
    m: 8,
    l: 12,
    xl: 24,
    round: 9999,
  },
  typography: {
    h1: {
      fontSize: 32,
      fontWeight: 'bold',
      color: colors.textPrimary,
    },
    h2: {
      fontSize: 24,
      fontWeight: 'bold',
      color: colors.textPrimary,
    },
    h3: {
      fontSize: 20,
      fontWeight: '600',
      color: colors.textPrimary,
    },
    body: {
      fontSize: 16,
      color: colors.textPrimary,
    },
    bodySecondary: {
      fontSize: 16,
      color: colors.textSecondary,
    },
    caption: {
      fontSize: 14,
      color: colors.textSecondary,
    },
    button: {
      fontSize: 16,
      fontWeight: '600',
      color: colors.textInverse,
    }
  }
};

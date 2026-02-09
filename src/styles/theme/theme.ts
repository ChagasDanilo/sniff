
import { createTheme } from '@shopify/restyle';
import { palette, paletteDark } from './palette';

const spacing = {
  s0: 0,
  s2: 2,
  s4: 4,
  s6: 6,
  s8: 8,
  s10: 10,
  s12: 12,
  s14: 14,
  s16: 16,
  s20: 20,
  s24: 24,
  s32: 32,
  s40: 40,
  s48: 48,
  s56: 56,
  s100: 100,
  s150: 150,
};
export const theme = createTheme({
  colors: palette,
  textVariants: {
    defaults: {},
  },
  spacing: spacing,
  borderRadii: {
    ...spacing,
    full: 200,
  },
});

export const darkTheme = {
  ...theme,
  colors: paletteDark,
};

export type Theme = typeof theme;
export type ThemeColors = keyof Theme['colors'];

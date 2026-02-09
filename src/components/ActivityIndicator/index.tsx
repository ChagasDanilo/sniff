import { useAppTheme } from '@/src/hooks/useAppTheme';
import { ThemeColors } from '@/src/styles';
import React from 'react';
import {
  ActivityIndicatorProps,
  ActivityIndicator as RNActivityIndicator,
} from 'react-native';

interface Props extends Omit<ActivityIndicatorProps, 'color'> {
  color?: ThemeColors;
}
export function ActivityIndicator({
  color = 'primaryOriginal',
  ...rest
}: Props) {
  const { colors } = useAppTheme();

  return (
    <RNActivityIndicator
      testID="activity-indicator"
      color={colors[color]}
      {...rest}
    />
  );
}

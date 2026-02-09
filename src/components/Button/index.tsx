import React from 'react';

import {
  Box,
  TouchableOpacityBox,
  TouchableOpacityBoxProps,
} from '@/components/Box';

import { ActivityIndicator } from '../ActivityIndicator';
import { Icon, IconProps } from '../Icon';
import { Text, TextProps } from '../Text';

import { buttonPresets } from './buttonPresets';

export type ButtonPreset =
  | 'primary'
  | 'outline'
  | 'ghost'
  | 'gray'
  | 'campaign';

export interface ButtonProps extends TouchableOpacityBoxProps {
  title: string;
  loading?: boolean;
  preset?: ButtonPreset;
  disabled?: boolean;
  leftIcon?: IconProps['name'];
  rightIcon?: IconProps['name'];
  textProps?: TextProps;
}

export function Button({
  title,
  loading,
  preset = 'primary',
  disabled,
  leftIcon,
  rightIcon,
  testID,
  textProps,
  ...touchableOpacityBoxProps
}: ButtonProps) {
  const buttonPreset = buttonPresets[preset][disabled ? 'disabled' : 'default'];

  return (
    <TouchableOpacityBox
      testID={testID || 'button'}
      disabled={disabled || loading}
      paddingHorizontal="s20"
      height={50}
      alignItems="center"
      justifyContent="center"
      borderRadius="s24"
      {...buttonPreset.container}
      {...touchableOpacityBoxProps}
      backgroundColor={
        disabled
          ? buttonPreset?.container?.backgroundColor
          : touchableOpacityBoxProps?.backgroundColor ||
            buttonPreset?.container?.backgroundColor
      }
    >
      {loading ? (
        <ActivityIndicator color={buttonPreset.content.color} />
      ) : (
        <Box
          flexDirection="row"
          alignItems="center"
          gap={leftIcon || rightIcon ? 's8' : 's0'}
        >
          {leftIcon && (
            <Icon
              name={leftIcon}
              size={20}
              color={buttonPreset.content.color}
            />
          )}
          <Text
            preset="paragraphMedium"
            bold
            color={buttonPreset.content.color}
            {...buttonPreset.content.textProps}
            {...textProps}
          >
            {title}
          </Text>
          {rightIcon && (
            <Icon
              name={rightIcon}
              size={20}
              color={buttonPreset.content.color}
            />
          )}
        </Box>
      )}
    </TouchableOpacityBox>
  );
}

import React, { useRef } from 'react';
import { TextInput as RNTextInput, TextStyle } from 'react-native';

import { useAppTheme } from '@/hooks/useAppTheme';

import { Box, BoxProps, PressableBox } from '../Box';
import { $fontFamily, $fontSizes, Text } from '../Text';

import { TextInputProps } from './types';

export function TextInput({
  label,
  errorMessage,
  RightComponent,
  LeftComponent,
  boxProps,
  containerProps,
  ...rnTextInputProps
}: TextInputProps) {
  const { colors } = useAppTheme();
  const inputRef = useRef<RNTextInput>(null);

  const $textInputContainer: BoxProps = {
    flexDirection: 'row',
    borderWidth: errorMessage ? 2 : 1,
    borderColor: errorMessage ? 'errorOriginal' : 'backgroundOriginal',
    padding: 's16',
    borderRadius: 's12',
    elevation: 2,
    shadowColor: 'black',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  };

  function focusInput() {
    inputRef.current?.focus();
  }
  return (
    <Box flexShrink={1} {...boxProps}>
      <PressableBox onPress={focusInput}>
        {label && (
          <Text preset="paragraphMedium" marginBottom="s4" semiBold>
            {label}
          </Text>
        )}
        <Box
          backgroundColor="backgroundSurface"
          {...$textInputContainer}
          {...containerProps}
        >
          {LeftComponent && (
            <Box justifyContent="center" mr="s10">
              {LeftComponent}
            </Box>
          )}
          <RNTextInput
            autoCapitalize="none"
            ref={inputRef}
            placeholderTextColor={'textOpacity'}
            style={[{ color: colors.text }, $textInputStyle]}
            {...rnTextInputProps}
          />
          {RightComponent && (
            <Box justifyContent="center" ml="s10">
              {RightComponent}
            </Box>
          )}
        </Box>
        {errorMessage && (
          <Text color="errorOriginal" preset="paragraphSmall" semiBold>
            {errorMessage}
          </Text>
        )}
      </PressableBox>
    </Box>
  );
}

export const $textInputStyle: TextStyle = {
  flexGrow: 1,
  flexShrink: 1,
  fontFamily: $fontFamily.regular,
  ...$fontSizes.paragraphMedium,
};

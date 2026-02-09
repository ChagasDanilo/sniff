import { TextInputProps as RNTextInputProps } from 'react-native';

import type { BoxProps } from '../Box';

export interface TextInputProps extends RNTextInputProps {
  label?: string;
  errorMessage?: string;
  RightComponent?: React.ReactElement;
  LeftComponent?: React.ReactElement;
  boxProps?: BoxProps;
  containerProps?: BoxProps;
}

export interface SearchTextInputProps extends Omit<
  TextInputProps,
  'onChangeText' | 'value'
> {
  onSearch: (text: string) => void;
}

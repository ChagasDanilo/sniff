import {
  ScrollView as RNScrollView,
  ScrollViewProps as RNScrollViewProps,
} from 'react-native';

export interface ScrollViewProps extends RNScrollViewProps {
  onKeyboardDismiss?: () => void;
}
export const ScrollView = ({
  children,
  contentContainerStyle,
  showsHorizontalScrollIndicator = false,
  showsVerticalScrollIndicator = false,
  contentInsetAdjustmentBehavior = 'never',
  keyboardShouldPersistTaps = 'handled',
  bounces = false,
  overScrollMode = 'never',
  onKeyboardDismiss,
  style,
  ...rest
}: ScrollViewProps) => {
  return (
    <RNScrollView
      showsHorizontalScrollIndicator={showsHorizontalScrollIndicator}
      showsVerticalScrollIndicator={showsVerticalScrollIndicator}
      contentInsetAdjustmentBehavior={contentInsetAdjustmentBehavior}
      keyboardShouldPersistTaps={keyboardShouldPersistTaps}
      bounces={bounces}
      overScrollMode={overScrollMode}
      keyboardDismissMode="on-drag"
      contentContainerStyle={[
        {
          flexGrow: 1,
          overflow: 'hidden',
        },
        contentContainerStyle,
      ]}
      style={style}
      {...rest}
    >
      {children}
    </RNScrollView>
  );
};

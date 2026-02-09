import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ActivityIndicator } from '../ActivityIndicator';
import { Box, BoxProps } from '../Box';

type ContainerProps = BoxProps & {
  hideSafeAreaTop?: boolean;
  hideSafeAreaBottom?: boolean;
  isLoading?: boolean;
};

export function Container({
  children,
  backgroundColor = 'backgroundOriginal',
  hideSafeAreaTop = false,
  hideSafeAreaBottom = false,
  isLoading = false,
  style,
  ...rest
}: ContainerProps) {
  const insets = useSafeAreaInsets();

  return (
    <Box
      flex={1}
      backgroundColor={backgroundColor}
      style={[
        {
          paddingTop: hideSafeAreaTop ? 0 : insets.top,
          paddingBottom: hideSafeAreaBottom ? 0 : insets.bottom,
        },
        style,
      ]}
      {...rest}
    >
      {isLoading ? (
        <Box flex={1} justifyContent="center" alignItems="center">
          <ActivityIndicator size={'large'} />
        </Box>
      ) : (
        children
      )}
    </Box>
  );
}

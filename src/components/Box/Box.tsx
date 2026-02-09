import { createBox } from '@shopify/restyle';
import { Theme } from '../../styles';

export const Box = createBox<Theme>();
export type BoxProps = React.ComponentProps<typeof Box>;

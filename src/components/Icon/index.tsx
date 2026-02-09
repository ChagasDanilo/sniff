import React from 'react';
import { Pressable } from 'react-native';

import { useAppTheme } from '@/hooks/useAppTheme';
import { ChevronDownIcon } from '@/src/assets/icons/ChevronDownIcon';
import { ChevronLeftIcon } from '@/src/assets/icons/ChevronLeftIcon';
import { ChevronRightIcon } from '@/src/assets/icons/ChevronRightIcon';
import { ChevronUpIcon } from '@/src/assets/icons/ChevronUpIcon';
import { CloseCircleIcon } from '@/src/assets/icons/CloseCircleIcon';
import { CloseIcon } from '@/src/assets/icons/CloseIcon';
import { HeartIcon } from '@/src/assets/icons/HeartIcon';
import { HeartOutlineIcon } from '@/src/assets/icons/HeartOutlineIcon';
import { SearchIcon } from '@/src/assets/icons/SearchIcon';

import { IconBase, IconName, IconProps } from './types';
export { IconBase, IconName, IconProps };
export function Icon({
  name,
  color = 'backgroundContrast',
  fillColor = 'backgroundOriginal',
  size = 14,
  onPress,
  ...rest
}: IconProps) {
  const { colors } = useAppTheme();
  const SVGIcon = iconRegistry[name];

  const iconProps: React.ComponentProps<typeof SVGIcon> = {
    size,
    color: colors[color],
    fillColor: colors[fillColor],
  };

  if (onPress) {
    return (
      <Pressable {...rest} testID={name} hitSlop={10} onPress={onPress}>
        <SVGIcon {...iconProps} />
      </Pressable>
    );
  }

  return <SVGIcon {...iconProps} />;
}

const iconRegistry = {
  // chevron icons
  chevronLeft: ChevronLeftIcon,
  chevronRight: ChevronRightIcon,
  chevronDown: ChevronDownIcon,
  chevronUp: ChevronUpIcon,

  // close icon
  close: CloseIcon,
  closeCircle: CloseCircleIcon,

  search: SearchIcon,
  heart: HeartIcon,
  heartOutline: HeartOutlineIcon,
};

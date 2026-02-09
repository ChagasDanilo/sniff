import React from 'react';

import Svg, { Path } from 'react-native-svg';

import { IconBase } from '@/components/Icon/types';

export function CloseIcon({ size = 20, color = 'black' }: IconBase) {
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M18 6L6 18M6 6l12 12"
        fill={color}
      />
    </Svg>
  );
}

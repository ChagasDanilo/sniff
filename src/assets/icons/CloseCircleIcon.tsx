import React from 'react';

import Svg, { Circle, Path } from 'react-native-svg';

import { IconBase } from '@/components/Icon/types';

export function CloseCircleIcon({ size = 20, color = 'black' }: IconBase) {
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <Circle cx="12" cy="12" r="10" stroke={color} strokeWidth="1.5" />
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M14.5 9.50002L9.5 14.5M9.49998 9.5L14.5 14.5"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </Svg>
  );
}

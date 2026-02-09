import React from 'react';

import Svg, { Path } from 'react-native-svg';

import { IconBase } from '@/components/Icon/types';

export function ChevronLeftIcon({ size = 20, color = 'black' }: IconBase) {
  return (
    <Svg width={size} height={size} viewBox="0 0 23 40" fill="none">
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M19.5329 0.000107115L23 3.4672L6.93418 19.533L23 35.5988L19.5329 39.0659L2.10708e-06 19.533L19.5329 0.000107115Z"
        fill={color}
      />
    </Svg>
  );
}

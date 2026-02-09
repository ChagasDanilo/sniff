import { ThemeColors } from '@/styles/theme';

import { ButtonPreset } from '.';
import { TouchableOpacityBoxProps } from '../Box/TouchableOpacityBox';
import { TextProps } from '../Text';

interface ButtonUI {
  container: TouchableOpacityBoxProps;
  content: { color: ThemeColors; textProps?: TextProps };
}

export const buttonPresets: Record<
  ButtonPreset,
  {
    default: ButtonUI;
    disabled: ButtonUI;
  }
> = {
  primary: {
    default: {
      container: {
        backgroundColor: 'secondaryOriginal',
      },
      content: { color: 'white' },
    },
    disabled: {
      container: {
        backgroundColor: 'gray4',
      },
      content: { color: 'gray2' },
    },
  },
  outline: {
    default: {
      container: {
        borderWidth: 2,
        borderColor: 'primaryOriginal',
      },
      content: { color: 'primaryOriginal' },
    },
    disabled: {
      container: {
        borderWidth: 2,
        borderColor: 'gray4',
      },
      content: { color: 'gray2' },
    },
  },
  ghost: {
    default: {
      container: {
        backgroundColor: 'white70',
        height: 40,
      },
      content: {
        color: 'black',
        textProps: {
          preset: 'paragraphSmall',
          bold: false,
        },
      },
    },
    disabled: {
      container: {
        backgroundColor: 'white',
        height: 40,
      },
      content: { color: 'black' },
    },
  },
  gray: {
    default: {
      container: {
        backgroundColor: 'buttonGrayContainer',
      },
      content: { color: 'buttonGrayContent' },
    },
    disabled: {
      container: {
        backgroundColor: 'gray4',
      },
      content: { color: 'gray2' },
    },
  },
  campaign: {
    default: {
      container: {
        borderWidth: 2,
        borderColor: 'campaign',
      },
      content: { color: 'campaign' },
    },
    disabled: {
      container: {
        borderWidth: 2,
        borderColor: 'gray4',
      },
      content: { color: 'gray2' },
    },
  },
};

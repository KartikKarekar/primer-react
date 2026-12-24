import {Spinner} from '..'
import figma from '@figma/code-connect'

figma.connect(
  Spinner,
  'https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=11025-38126',
  {
    props: {
      size: figma.enum('size', {
        small: 'small',
        medium: 'medium',
        large: 'large',
      }),
    },
    example: ({size}) => <Spinner size={size} />,
  },
)

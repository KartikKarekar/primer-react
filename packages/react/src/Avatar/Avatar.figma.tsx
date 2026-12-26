import {Avatar} from '..'
import figma from '@figma/code-connect'

figma.connect(Avatar, 'https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=3805-11', {
  props: {
    size: figma.enum('size', {
      '16px': 16,
      '20px': 20,
      '24px': 24,
      '28px': 28,
      '32px': 32,
      '40px': 40,
      '48px': 48,
      '64px': 64,
    }),
    square: figma.boolean('square'),
  },
  example: ({size, square}) => <Avatar src="/path/to/file/mona.png" size={size} square={square} />,
})

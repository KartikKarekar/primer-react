import Heading from './Heading'
import figma from '@figma/code-connect'

figma.connect(
  Heading,
  'https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=21069-78785',
  {
    props: {
      text: figma.textContent('Text'),
      variant: figma.enum('variant', {
        large: 'large',
        medium: 'medium',
        small: 'small',
      }),
    },
    example: ({text, variant}) => <Heading variant={variant}>{text}</Heading>,
  },
)

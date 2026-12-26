import {CounterLabel} from '..'
import figma from '@figma/code-connect'

figma.connect(
  CounterLabel,
  'https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=18959-64970',
  {
    props: {
      variant: figma.enum('variant', {
        primary: 'primary',
        secondary: 'secondary',
      }),
      count: figma.textContent('text'),
    },
    example: ({variant, count}) => <CounterLabel variant={variant}>{count}</CounterLabel>,
  },
)

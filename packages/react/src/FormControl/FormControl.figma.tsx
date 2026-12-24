import figma from '@figma/code-connect'
import FormControl from '../FormControl'

/* eslint eslint-comments/no-use: off */
/* eslint-disable primer-react/direct-slot-children */

figma.connect(
  FormControl.Label,
  'https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=34462-69137',
  {
    props: {
      label: figma.textContent('Label'),
    },
    example: ({label}) => <FormControl.Label>{label}</FormControl.Label>,
  },
)

figma.connect(
  FormControl.Caption,
  'https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=15341-47232',
  {
    props: {
      caption: figma.textContent('Caption'),
    },
    example: ({caption}) => <FormControl.Caption>{caption}</FormControl.Caption>,
  },
)
/* eslint-enable primer-react/direct-slot-children */

figma.connect(
  FormControl.Validation,
  'https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=34428-2171',
  {
    props: {
      text: figma.textContent('text'),
      variant: figma.enum('variant', {
        error: 'error',
        success: 'success',
      }),
    },
    example: ({text, variant}) => <FormControl.Validation variant={variant}>{text}</FormControl.Validation>,
  },
)

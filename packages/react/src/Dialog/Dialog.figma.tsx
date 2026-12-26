import {Dialog, type DialogProps} from '.'
import figma from '@figma/code-connect'

figma.connect(
  Dialog,
  'https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=16593-65798',
  {
    props: {
      // These props were automatically mapped based on your linked code:
      position: figma.enum<DialogProps['position']>('position', {
        center: 'center',
        left: 'left',
        right: 'right',
        bottom: {narrow: 'bottom'},
        fullscreen: {narrow: 'fullscreen'},
      }),
      // Figma's size sets the width only. Portrait heights have no match in code,
      // and "full" is left out because the narrow positions already fill the width.
      width: figma.enum('size', {
        small: 'small',
        medium: 'medium',
        large: 'large',
        xlarge: 'xlarge',
        '960px': '960px',
        'medium-portrait': 'medium',
        'large-portrait': 'large',
      }),
    },
    example: props => <Dialog onClose={() => {}} position={props.position} width={props.width} />,
  },
)

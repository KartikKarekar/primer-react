import {ProgressBar} from '.'
import figma from '@figma/code-connect'

figma.connect(
  ProgressBar,
  'https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=34727-143491',
  {
    props: {
      size: figma.enum('size', {
        small: 'small',
        default: 'default',
        large: 'large',
      }),
      children: figma.children(['_ProgressBar.item', '_ProgressBar.item', '_ProgressBar.item']),
    },
    example: ({size, children}) => (
      <ProgressBar barSize={size} progress="...">
        {children}
      </ProgressBar>
    ),
  },
)

figma.connect(
  ProgressBar.Item,
  'https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=34334-68158',
  {
    props: {
      color: figma.enum('color', {
        green: 'success.emphasis',
        blue: 'accent.emphasis',
        purple: 'done.emphasis',
        orange: 'severe.emphasis',
        red: 'danger.emphasis',
        pink: 'sponsors.emphasis',
        yellow: 'attention.emphasis',
        gray: 'neutral.emphasis',
      }),
    },
    example: ({color}) => <ProgressBar.Item bg={color} />,
  },
)

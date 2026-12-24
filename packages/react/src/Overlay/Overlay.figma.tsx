// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-nocheck
import {Overlay} from '..'
import figma from '@figma/code-connect'

figma.connect(
  Overlay,
  'https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=9685-44751',
  {
    props: {
      children: figma.children('*'),
      overflow: figma.boolean('overflow'),
    },
    example: ({children}) => (
      <Overlay onClickOutside={() => {}} onEscape={() => {}} returnFocusRef={}>
        {children}
      </Overlay>
    ),
  },
)

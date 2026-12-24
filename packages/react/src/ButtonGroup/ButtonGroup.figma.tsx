import {ButtonGroup} from '..'
import figma from '@figma/code-connect'

figma.connect(
  ButtonGroup,
  'https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=36325-3634',
  {
    props: {
      children: figma.children('*'),
    },
    example: ({children}) => <ButtonGroup>{children}</ButtonGroup>,
  },
)

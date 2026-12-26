import {AvatarStack} from '..'
import figma from '@figma/code-connect'

figma.connect(
  AvatarStack,
  'https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=3805-24',
  {
    props: {
      children: figma.children('*'),
    },
    example: ({children}) => <AvatarStack>{children}</AvatarStack>,
  },
)

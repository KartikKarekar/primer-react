import {Header} from '..'
import figma from '@figma/code-connect'

figma.connect(Header, 'https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=26738-6196', {
  example: () => <Header />,
})

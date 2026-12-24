import figma from '@figma/code-connect'

figma.connect('https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=19009-64824', {
  props: {
    icon: figma.children('*'),
  },
  example: ({icon}) => <>{icon}</>,
})

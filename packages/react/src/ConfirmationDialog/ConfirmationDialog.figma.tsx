import {ConfirmationDialog} from './ConfirmationDialog'
import figma from '@figma/code-connect'

figma.connect(
  ConfirmationDialog,
  'https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=16593-65794',
  {
    props: {
      headerProps: figma.nestedProps('Header', {
        title: figma.string('title'),
      }),
    },
    example: ({headerProps}) => <ConfirmationDialog onClose={() => {}} title={headerProps.title} />,
  },
)

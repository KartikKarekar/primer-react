import {Tooltip} from './Tooltip'
import figma from '@figma/code-connect'

figma.connect(
  Tooltip,
  'https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=25702-1394',
  {
    props: {
      text: figma.string('text'),
    },
    example: ({text}) => <Tooltip text={text} />,
  },
)

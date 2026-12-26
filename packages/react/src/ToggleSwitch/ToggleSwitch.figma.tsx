import {ToggleSwitch} from '..'
import figma from '@figma/code-connect'

figma.connect(
  ToggleSwitch,
  'https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=13518-50189',
  {
    props: {
      focused: figma.boolean('focused'),
      size: figma.enum('size', {
        medium: 'medium',
        small: 'small',
      }),
      loading: figma.enum('state', {
        loading: true,
      }),
      checked: figma.boolean('checked'),
      labelposition: figma.enum('label position', {
        start: 'start',
        end: 'end',
      }),
    },
    example: ({size, checked, labelposition, loading}) => (
      <ToggleSwitch
        aria-labelledby=""
        size={size}
        checked={checked}
        statusLabelPosition={labelposition}
        loading={loading}
      />
    ),
  },
)

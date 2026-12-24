import {figma} from '@figma/code-connect'
import {IconButton} from '.'
import type {VariantType} from './types'
// Figma can't tell Code Connect which icon is used, because the icons come from a
// library we can't publish mappings to. The developer has to replace this one.
import {QuestionIcon as YourIcon} from '@primer/octicons-react'

figma.connect(
  IconButton,
  'https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=30468-5843',
  {
    props: {
      variant: figma.enum<VariantType>('variant', {
        primary: 'primary',
        secondary: 'default',
        danger: 'danger',
        invisible: 'invisible',
      }),
      size: figma.enum('size', {
        small: 'small',
        medium: 'medium',
        large: 'large',
      }),
      ariaLabel: figma.string('aria-label'),
      disabled: figma.enum('state', {disabled: true}),
      loading: figma.enum('state', {loading: true}),
      inactive: figma.enum('state', {inactive: true}),
    },
    example: ({ariaLabel, variant, size, disabled, loading, inactive}) => (
      <IconButton
        variant={variant}
        icon={YourIcon}
        aria-label={ariaLabel}
        size={size}
        disabled={disabled}
        loading={loading}
        inactive={inactive}
      />
    ),
  },
)

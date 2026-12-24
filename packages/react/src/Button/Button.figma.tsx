import {figma} from '@figma/code-connect'
import {TriangleDownIcon} from '@primer/octicons-react'
import {Button} from '.'

const sharedProps = {
  label: figma.textContent('Button'),
  size: figma.enum('size', {
    small: 'small',
    medium: 'medium',
    large: 'large',
  }),
  alignContent: figma.enum('alignContent', {
    start: 'start',
    center: 'center',
  }),
  counter: figma.boolean('counter?', {
    true: figma.nestedProps('CounterLabel', {count: figma.textContent('text')}),
    false: {count: undefined},
  }),
  trailingAction: figma.boolean('dropdown?', {
    true: TriangleDownIcon,
    false: undefined,
  }),
}

figma.connect(Button, 'https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=30258-5582', {
  props: {
    ...sharedProps,
    // Not in sharedProps: LoadingButton has no link variant in Figma, and Code Connect ignores an override of a spread prop
    variant: figma.enum('variant', {
      primary: 'primary',
      secondary: 'default',
      danger: 'danger',
      invisible: 'invisible',
      link: 'link',
    }),
    disabled: figma.enum('state', {disabled: true}),
    inactive: figma.enum('state', {inactive: true}),
    leadingVisual: figma.boolean('leadingVisual?', {
      true: figma.instance('leadingVisual'),
      false: undefined,
    }),
    trailingVisual: figma.boolean('trailingVisual?', {
      true: figma.instance('trailingVisual'),
      false: undefined,
    }),
  },
  example: ({
    size,
    disabled,
    inactive,
    alignContent,
    leadingVisual,
    trailingVisual,
    trailingAction,
    counter,
    variant,
    label,
  }) => (
    <Button
      size={size}
      disabled={disabled}
      inactive={inactive}
      alignContent={alignContent}
      variant={variant}
      leadingVisual={leadingVisual}
      trailingVisual={trailingVisual}
      trailingAction={trailingAction}
      count={counter.count}
    >
      {label}
    </Button>
  ),
})

// Figma has a separate LoadingButton component. In code, loading is a prop on Button.
figma.connect(Button, 'https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=30094-1958', {
  props: {
    ...sharedProps,
    variant: figma.enum('variant', {
      primary: 'primary',
      secondary: 'default',
      danger: 'danger',
      invisible: 'invisible',
    }),
  },
  example: ({size, alignContent, trailingAction, counter, variant, label}) => (
    <Button
      loading
      size={size}
      alignContent={alignContent}
      variant={variant}
      trailingAction={trailingAction}
      count={counter.count}
    >
      {label}
    </Button>
  ),
})

import RadioGroup from '.'
import figma from '@figma/code-connect'

const props = {
  Validation: figma.boolean('validation?'),
  validationProps: figma.nestedProps('Validation', {
    // RadioGroup in Figma still uses an old copy of FormControl.Validation with this name
    text: figma.string('Validation message'),
    variant: figma.enum('variant', {
      error: 'error',
      success: 'success',
    }),
  }),
  Caption: figma.boolean('caption?'),
  captionProps: figma.nestedProps('Caption', {
    text: figma.textContent('Caption'),
  }),
  Label: figma.boolean('label?'),
  labelProps: figma.nestedProps('Label', {
    text: figma.string('text'),
  }),
  children: figma.nestedProps('Items', {
    items: figma.children('*'),
  }),
}

figma.connect(
  RadioGroup,
  'https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=38325-1047',
  {
    props,
    example: ({labelProps, children}) => (
      <RadioGroup name="...">
        <RadioGroup.Label visuallyHidden>{labelProps.text}</RadioGroup.Label>
        {children.items}
      </RadioGroup>
    ),
  },
)

figma.connect(
  RadioGroup,
  'https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=38325-1047',
  {
    props,
    variant: {'label?': true, 'caption?': false, 'validation?': false},
    example: ({labelProps, children}) => (
      <RadioGroup name="...">
        <RadioGroup.Label>{labelProps.text}</RadioGroup.Label>
        {children.items}
      </RadioGroup>
    ),
  },
)
figma.connect(
  RadioGroup,
  'https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=38325-1047',
  {
    props,
    variant: {'label?': true, 'caption?': true, 'validation?': false},
    example: ({labelProps, captionProps, children}) => (
      <RadioGroup name="...">
        <RadioGroup.Label>{labelProps.text}</RadioGroup.Label>
        <RadioGroup.Caption>{captionProps.text}</RadioGroup.Caption>
        {children.items}
      </RadioGroup>
    ),
  },
)

figma.connect(
  RadioGroup,
  'https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=38325-1047',
  {
    props,
    variant: {'label?': true, 'caption?': false, 'validation?': true},
    example: ({labelProps, validationProps, children}) => (
      <RadioGroup name="...">
        <RadioGroup.Label>{labelProps.text}</RadioGroup.Label>
        {children.items}
        <RadioGroup.Validation variant={validationProps.variant}>{validationProps.text}</RadioGroup.Validation>
      </RadioGroup>
    ),
  },
)
figma.connect(
  RadioGroup,
  'https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=38325-1047',
  {
    props,
    variant: {'label?': true, 'caption?': true, 'validation?': true},
    example: ({labelProps, captionProps, validationProps, children}) => (
      <RadioGroup name="...">
        <RadioGroup.Label>{labelProps.text}</RadioGroup.Label>
        <RadioGroup.Caption>{captionProps.text}</RadioGroup.Caption>
        {children.items}
        <RadioGroup.Validation variant={validationProps.variant}>{validationProps.text}</RadioGroup.Validation>
      </RadioGroup>
    ),
  },
)

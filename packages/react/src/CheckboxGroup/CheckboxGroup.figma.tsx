import {CheckboxGroup} from '..'
import figma from '@figma/code-connect'

const props = {
  Validation: figma.boolean('validation?'),
  validationProps: figma.nestedProps('Validation', {
    text: figma.string('validationMessage'),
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
  labelProps: figma.nestedProps('FormControl.Label', {
    text: figma.textContent('Label'),
  }),
  children: figma.nestedProps('Items', {
    items: figma.children('*'),
  }),
}

figma.connect(
  CheckboxGroup,
  'https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=38286-5208',
  {
    props,
    example: ({labelProps, children}) => (
      <CheckboxGroup>
        <CheckboxGroup.Label visuallyHidden>{labelProps.text}</CheckboxGroup.Label>
        {children.items}
      </CheckboxGroup>
    ),
  },
)

figma.connect(
  CheckboxGroup,
  'https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=38286-5208',
  {
    props,
    variant: {'label?': true, 'caption?': false, 'validation?': false},
    example: ({labelProps, children}) => (
      <CheckboxGroup>
        <CheckboxGroup.Label>{labelProps.text}</CheckboxGroup.Label>
        {children.items}
      </CheckboxGroup>
    ),
  },
)
figma.connect(
  CheckboxGroup,
  'https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=38286-5208',
  {
    props,
    variant: {'label?': true, 'caption?': true, 'validation?': false},
    example: ({labelProps, captionProps, children}) => (
      <CheckboxGroup>
        <CheckboxGroup.Label>{labelProps.text}</CheckboxGroup.Label>
        <CheckboxGroup.Caption>{captionProps.text}</CheckboxGroup.Caption>
        {children.items}
      </CheckboxGroup>
    ),
  },
)

figma.connect(
  CheckboxGroup,
  'https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=38286-5208',
  {
    props,
    variant: {'label?': true, 'caption?': false, 'validation?': true},
    example: ({labelProps, validationProps, children}) => (
      <CheckboxGroup>
        <CheckboxGroup.Label>{labelProps.text}</CheckboxGroup.Label>
        {children.items}
        <CheckboxGroup.Validation variant={validationProps.variant}>{validationProps.text}</CheckboxGroup.Validation>
      </CheckboxGroup>
    ),
  },
)
figma.connect(
  CheckboxGroup,
  'https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=38286-5208',
  {
    props,
    variant: {'label?': true, 'caption?': true, 'validation?': true},
    example: ({labelProps, captionProps, validationProps, children}) => (
      <CheckboxGroup>
        <CheckboxGroup.Label>{labelProps.text}</CheckboxGroup.Label>
        <CheckboxGroup.Caption>{captionProps.text}</CheckboxGroup.Caption>
        {children.items}
        <CheckboxGroup.Validation variant={validationProps.variant}>{validationProps.text}</CheckboxGroup.Validation>
      </CheckboxGroup>
    ),
  },
)

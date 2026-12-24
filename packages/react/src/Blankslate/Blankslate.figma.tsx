import {Blankslate} from '../experimental'
import figma from '@figma/code-connect'

const props = {
  // Figma has a separate visual layer for the small size
  leadingVisual: figma.enum('size', {
    small: figma.nestedProps('_BlankslateVisual/small', {item: figma.children('leadingVisual')}),
    medium: figma.nestedProps('_BlankslateVisual/medium', {item: figma.children('leadingVisual')}),
    large: figma.nestedProps('_BlankslateVisual/medium', {item: figma.children('leadingVisual')}),
  }),
  size: figma.enum('size', {
    small: 'small',
    medium: 'medium',
    large: 'large',
  }),
  spacious: figma.boolean('spacious'),
  border: figma.boolean('border'),
  heading: figma.textContent('Text: Heading'),
  description: figma.textContent('Text: Description'),
  PrimaryAction: figma.children('_BlankSlate.PrimaryAction'),
  SecondaryActionText: figma.boolean('secondaryAction?', {
    true: figma.textContent('Secondary action link'),
    false: undefined,
  }),
}

figma.connect(
  Blankslate,
  'https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=4398-2383',
  {
    props,
    variant: {'secondaryAction?': 'true'},
    example: ({leadingVisual, border, spacious, size, description, heading, SecondaryActionText, PrimaryAction}) => (
      <Blankslate border={border} spacious={spacious} size={size}>
        <Blankslate.Visual>{leadingVisual.item}</Blankslate.Visual>
        <Blankslate.Heading>{heading}</Blankslate.Heading>
        <Blankslate.Description>{description}</Blankslate.Description>
        <Blankslate.SecondaryAction href="">{SecondaryActionText}</Blankslate.SecondaryAction>
        {PrimaryAction}
      </Blankslate>
    ),
  },
)
figma.connect(
  Blankslate,
  'https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=4398-2383',
  {
    props,
    variant: {'secondaryAction?': 'false'},
    example: ({leadingVisual, border, spacious, size, description, heading, PrimaryAction}) => (
      <Blankslate border={border} spacious={spacious} size={size}>
        <Blankslate.Visual>{leadingVisual.item}</Blankslate.Visual>
        <Blankslate.Heading>{heading}</Blankslate.Heading>
        <Blankslate.Description>{description}</Blankslate.Description>
        {PrimaryAction}
      </Blankslate>
    ),
  },
)

figma.connect(
  Blankslate,
  'https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=40491-3841',
  {
    props: {
      PrimaryAction: figma.nestedProps('Primary action', {
        text: figma.textContent('Button'),
        icon: figma.children('icon'),
        variant: figma.enum('variant', {
          primary: 'primary',
          secondary: 'secondary',
          danger: 'danger',
          invisible: 'invisible',
        }),
      }),
    },
    example: ({PrimaryAction}) => (
      <Blankslate.PrimaryAction href="">
        {PrimaryAction.icon}
        {PrimaryAction.text}
      </Blankslate.PrimaryAction>
    ),
  },
)

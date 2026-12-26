// Each example is a fragment that Code Connect places inside an ActionList.Item
/* eslint eslint-comments/no-use: off */
/* eslint-disable primer-react/direct-slot-children */
import {ActionList} from '.'
import figma from '@figma/code-connect'

figma.connect(
  ActionList.Description,
  'https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=15039-46267',
  {
    props: {
      label: figma.textContent('label'),
    },
    // Only text, so there is nothing to import
    imports: [],
    example: ({label}) => <>{label}</>,
  },
)

figma.connect(
  ActionList.Description,
  'https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=15021-46365',
  {
    props: {
      label: figma.textContent('label'),
      description: figma.textContent('description'),
    },
    example: ({label, description}) => (
      <>
        {label}
        <ActionList.Description variant="block">{description}</ActionList.Description>
      </>
    ),
  },
)

figma.connect(
  ActionList.Description,
  'https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=28656-141637',
  {
    props: {
      label: figma.textContent('label'),
      description: figma.textContent('description'),
    },
    example: ({label, description}) => (
      <>
        {label}
        <ActionList.Description>{description}</ActionList.Description>
      </>
    ),
  },
)

/** DANGER VARIANT **/

figma.connect(
  ActionList.Description,
  'https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=15114-48250',
  {
    props: {
      label: figma.textContent('label'),
    },
    // Only text, so there is nothing to import
    imports: [],
    example: ({label}) => <>{label}</>,
  },
)

figma.connect(
  ActionList.Description,
  'https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=15114-48249',
  {
    props: {
      label: figma.textContent('label'),
      description: figma.textContent('description'),
    },
    example: ({label, description}) => (
      <>
        {label}
        <ActionList.Description variant="block">{description}</ActionList.Description>
      </>
    ),
  },
)

figma.connect(
  ActionList.Description,
  'https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=28656-142729',
  {
    props: {
      label: figma.textContent('label'),
      description: figma.textContent('description'),
    },
    example: ({label, description}) => (
      <>
        {label}
        <ActionList.Description>{description}</ActionList.Description>
      </>
    ),
  },
)

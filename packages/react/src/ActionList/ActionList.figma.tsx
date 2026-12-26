// Each example is a fragment that Code Connect places inside an ActionList.Item
/* eslint eslint-comments/no-use: off */
/* eslint-disable primer-react/direct-slot-children */
// Figma can't tell Code Connect which icon is used, because the icons come from a
// library we can't publish mappings to. The developer has to replace this one.
import {QuestionIcon as YourIcon} from '@primer/octicons-react'
import {ActionList} from '.'
import figma from '@figma/code-connect'

figma.connect(
  ActionList,
  'https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=39883-5896',
  {
    props: {
      children: figma.children('*'),
      selectionVariant: figma.enum('selectionVariant', {
        single: 'single',
        radio: 'radio',
        multiple: 'multiple',
        none: undefined,
      }),
    },
    example: ({children, selectionVariant}) => <ActionList selectionVariant={selectionVariant}>{children}</ActionList>,
  },
)

figma.connect(
  ActionList.Divider,
  'https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=6-38843',
  {
    props: {},
    example: () => <ActionList.Divider />,
  },
)

figma.connect(
  ActionList.LeadingVisual,
  'https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=15039-46399',
  {
    props: {
      child: figma.children('*'),
    },
    example: ({child}) => <ActionList.LeadingVisual>{child}</ActionList.LeadingVisual>,
  },
)

figma.connect(
  ActionList.LeadingVisual,
  'https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=15039-46400',
  {
    props: {
      child: figma.children('*'),
    },
    example: ({child}) => <ActionList.LeadingVisual>{child}</ActionList.LeadingVisual>,
  },
)

figma.connect(
  ActionList.LeadingVisual,
  'https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=23595-96989',
  {
    example: () => (
      <ActionList.LeadingVisual>
        <div
          style={{borderRadius: 'var(--borderRadius-full)', display: 'inline-block', height: '10px', width: '10px'}}
        ></div>
      </ActionList.LeadingVisual>
    ),
  },
)

figma.connect(
  ActionList.TrailingAction,
  'https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=15096-46632',
  {
    props: {
      child: figma.children('*'),
    },
    example: ({child}) => <ActionList.TrailingAction label="Trailing Action">{child}</ActionList.TrailingAction>,
  },
)

figma.connect(
  ActionList.TrailingAction,
  'https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=15096-52769',
  {
    props: {
      child: figma.children('*'),
    },
    example: ({child}) => <ActionList.TrailingAction label="Trailing Action">{child}</ActionList.TrailingAction>,
  },
)

figma.connect(
  ActionList.TrailingAction,
  'https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=15096-46633',
  {
    props: {
      text: figma.textContent('Trailing text'),
    },
    example: ({text}) => <ActionList.TrailingAction label="Trailing Action">{text}</ActionList.TrailingAction>,
  },
)

figma.connect(
  ActionList.GroupHeading,
  'https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=6-38837',
  {
    props: {
      variant: figma.enum('variant', {
        subtle: 'subtle',
        filled: 'filled',
      }),
      title: figma.string('title'),
    },
    example: ({variant, title}) => <ActionList.GroupHeading variant={variant}>{title}</ActionList.GroupHeading>,
  },
)

figma.connect(
  ActionList.Item,
  'https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=15096-47245',
  {
    props: {
      text: figma.children('label and description'),
      selected: figma.boolean('currentSelection'),
      leadingVisual: figma.instance('leadingVisual'),
      trailingVisual: figma.instance('trailingVisual'),
    },
    example: ({text, selected, leadingVisual, trailingVisual}) => (
      <ActionList.Item variant="default" selected={selected}>
        {leadingVisual}
        {text}
        {trailingVisual}
      </ActionList.Item>
    ),
  },
)

figma.connect(
  ActionList.Item,
  'https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=29564-68229',
  {
    props: {
      text: figma.children('label and description'),
      selected: figma.boolean('currentSelection'),
      leadingVisual: figma.instance('leadingVisual'),
      trailingVisual: figma.instance('trailingVisual'),
    },
    example: ({text, selected, leadingVisual, trailingVisual}) => (
      <ActionList.Item variant="default" disabled selected={selected}>
        {leadingVisual}
        {text}
        {trailingVisual}
      </ActionList.Item>
    ),
  },
)

figma.connect(
  ActionList.Item,
  'https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=30051-5381',
  {
    props: {
      text: figma.children('label and description'),
      selected: figma.boolean('currentSelection'),
      leadingVisual: figma.instance('leadingVisual'),
      trailingVisual: figma.instance('trailingVisual'),
    },
    example: ({text, selected, leadingVisual, trailingVisual}) => (
      <ActionList.Item variant="default" loading selected={selected}>
        {leadingVisual}
        {text}
        {trailingVisual}
      </ActionList.Item>
    ),
  },
)

/** DANGER ITEM */
figma.connect(
  ActionList.Item,
  'https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=15614-56205',
  {
    props: {
      text: figma.children('label and description'),
      leadingVisual: figma.children('leadingVisualIcon'),
    },
    example: ({text, leadingVisual}) => (
      <ActionList.Item variant="danger">
        {leadingVisual}
        {text}
      </ActionList.Item>
    ),
  },
)
/** Single Select ITEM */
figma.connect(
  ActionList.Item,
  'https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=15614-56202',
  {
    props: {
      size: figma.enum('size', {
        small: 'small',
        medium: 'medium',
        large: 'large',
      }),
      selected: figma.boolean('selected?'),
      currentSelection: figma.boolean('currentSelection'),
      text: figma.children('label and description'),
      leadingVisual: figma.children('leadingVisual'),
    },
    example: ({text, selected, currentSelection, leadingVisual}) => (
      <ActionList.Item selected={selected} active={currentSelection}>
        {leadingVisual}
        {text}
      </ActionList.Item>
    ),
  },
)

figma.connect(
  ActionList.Item,
  'https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=29564-70674',
  {
    props: {
      size: figma.enum('size', {
        'small (default)': 'small',
        medium: 'medium',
        large: 'large',
      }),
      selected: figma.boolean('selected?'),
      currentSelection: figma.boolean('currentSelection'),
      text: figma.children('label and description'),
      leadingVisual: figma.children('leadingVisual/avatar'),
    },
    example: ({text, selected, currentSelection, leadingVisual}) => (
      <ActionList.Item selected={selected} active={currentSelection} disabled>
        {leadingVisual}
        {text}
      </ActionList.Item>
    ),
  },
)

figma.connect(
  ActionList.Item,
  'https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=30051-4912',
  {
    props: {
      size: figma.enum('size', {
        'small (default)': 'small',
        medium: 'medium',
        large: 'large',
      }),
      selected: figma.boolean('selected?'),
      currentSelection: figma.boolean('currentSelection'),
      text: figma.children('label and description'),
      leadingVisual: figma.children('leadingVisual/avatar'),
    },
    example: ({text, selected, currentSelection, leadingVisual}) => (
      <ActionList.Item selected={selected} active={currentSelection} loading>
        {leadingVisual}
        {text}
      </ActionList.Item>
    ),
  },
)

/** Radio Select ITEM */
figma.connect(
  ActionList.Item,
  'https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=7956-101243',
  {
    props: {
      selected: figma.boolean('selected?'),
      currentSelection: figma.boolean('currentSelection'),
      disabled: figma.enum('state', {disabled: true}),
      text: figma.children('label and description'),
      leadingVisual: figma.children('leadingVisual'),
    },
    example: ({text, selected, currentSelection, disabled, leadingVisual}) => (
      <ActionList.Item selected={selected} active={currentSelection} disabled={disabled}>
        {leadingVisual}
        {text}
      </ActionList.Item>
    ),
  },
)

/** Multi Select ITEM */
figma.connect(
  ActionList.Item,
  'https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=15614-56203',
  {
    props: {
      text: figma.children('label and description'),
      selected: figma.boolean('currentSelection'),
      leadingVisual: figma.instance('leadingVisual'),
      trailingVisual: figma.instance('trailingVisual'),
    },
    example: ({text, selected, leadingVisual, trailingVisual}) => (
      <ActionList.Item selected={selected}>
        {leadingVisual}
        {text}
        {trailingVisual}
      </ActionList.Item>
    ),
  },
)
figma.connect(
  ActionList.Item,
  'https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=29564-70145',
  {
    props: {
      text: figma.children('label and description'),
      selected: figma.boolean('currentSelection'),
      leadingVisual: figma.instance('leadingVisual'),
      trailingVisual: figma.instance('trailingVisual'),
    },
    example: ({text, selected, leadingVisual, trailingVisual}) => (
      <ActionList.Item selected={selected} disabled>
        {leadingVisual}
        {text}
        {trailingVisual}
      </ActionList.Item>
    ),
  },
)
figma.connect(
  ActionList.Item,
  'https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=30051-5141',
  {
    props: {
      text: figma.children('label and description'),
      selected: figma.boolean('currentSelection'),
      leadingVisual: figma.instance('leadingVisual'),
      trailingVisual: figma.instance('trailingVisual'),
    },
    example: ({text, selected, leadingVisual, trailingVisual}) => (
      <ActionList.Item selected={selected} loading>
        {leadingVisual}
        {text}
        {trailingVisual}
      </ActionList.Item>
    ),
  },
)

/** ITEM with a button at the end */
figma.connect(
  ActionList.TrailingAction,
  'https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=15834-63080',
  {
    props: {
      disabled: figma.enum('state', {disabled: true}),
    },
    // Figma has no label for this button, so the developer has to write one, and pick the icon
    example: ({disabled}) => (
      <ActionList.TrailingAction as="button" label="Describe the action" icon={YourIcon} disabled={disabled} />
    ),
  },
)

figma.connect(
  ActionList.Item,
  'https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=15836-62021',
  {
    props: {
      text: figma.instance('description'),
      active: figma.boolean('currentSelection'),
      disabled: figma.enum('state', {disabled: true}),
      leadingVisual: figma.boolean('leadingVisual?', {
        true: figma.instance('leadingVisual'),
        false: undefined,
      }),
      trailingVisual: figma.boolean('trailingVisual?', {
        true: figma.instance('trailingVisual'),
        false: undefined,
      }),
      trailingAction: figma.children('ActionList/ActionButton'),
    },
    example: ({text, active, disabled, leadingVisual, trailingVisual, trailingAction}) => (
      <ActionList.Item active={active} disabled={disabled}>
        {leadingVisual}
        {text}
        {trailingVisual}
        {trailingAction}
      </ActionList.Item>
    ),
  },
)

import {NavList} from '.'
import figma from '@figma/code-connect'

figma.connect(
  NavList,
  'https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=16716-62541',
  {
    props: {
      children: figma.children('*'),
    },
    example: ({children}) => <NavList>{children}</NavList>,
  },
)

figma.connect(
  NavList.Item,
  'https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=40009-6314',
  {
    props: {
      actionList: figma.nestedProps('label and description', {
        text: figma.textContent('label'),
      }),
    },
    example: ({actionList}) => <NavList.Item href="#">{actionList.text}</NavList.Item>,
  },
)
/** Subitem **/
figma.connect(
  NavList.Item,
  'https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=15175-71561',
  {
    props: {
      text: figma.textContent('Action list item'),
    },
    example: ({text}) => <NavList.Item href="#">{text}</NavList.Item>,
  },
)
/** Collapsible item **/
figma.connect(
  NavList.Item,
  'https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=16716-62586',
  {
    props: {
      actionList: figma.nestedProps('label and description', {
        text: figma.textContent('label'),
      }),
      children: figma.children('NavList.Item/SubItem'),
    },
    example: ({actionList, children}) => (
      <NavList.Item>
        {actionList.text}
        <NavList.SubNav>{children}</NavList.SubNav>
      </NavList.Item>
    ),
  },
)

figma.connect(
  NavList.GroupHeading,
  'https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=40065-84253',
  {
    props: {
      actionList: figma.nestedProps('ActionList.GroupHeading', {
        title: figma.string('title'),
      }),
    },
    example: ({actionList}) => <NavList.GroupHeading>{actionList.title}</NavList.GroupHeading>,
  },
)

figma.connect(
  NavList.Divider,
  'https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=40065-83912',
  {
    props: {},
    example: () => <NavList.Divider />,
  },
)

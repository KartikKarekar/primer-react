import {SelectPanel} from '.'
import figma from '@figma/code-connect'

figma.connect(
  SelectPanel,
  'https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=40704-73019',
  {
    example: () => (
      <SelectPanel
        items={[]}
        onOpenChange={() => {}}
        onFilterChange={() => {}}
        open={false}
        onSelectedChange={() => {}}
        selected={[]}
      />
    ),
  },
)

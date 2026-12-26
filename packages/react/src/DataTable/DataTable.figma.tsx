import {DataTable} from '../experimental'
import figma from '@figma/code-connect'

const data = [
  {
    id: 1,
    name: 'Example',
  },
]

figma.connect(
  DataTable,
  'https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=28591-24975',
  {
    example: () => (
      <DataTable
        data={data}
        columns={[
          {
            header: 'Example',
            field: 'name',
            rowHeader: true,
          },
        ]}
      />
    ),
  },
)

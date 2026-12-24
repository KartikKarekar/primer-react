import Pagination from '.'
import figma from '@figma/code-connect'

figma.connect(
  Pagination,
  'https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=34607-94621',
  {
    props: {
      showPages: figma.boolean('showPages'),
      pages: figma.nestedProps('Pages', {
        currentPage: figma.enum('currentPage', {
          '1': 1,
          '2': 2,
          '3': 3,
          '4': 4,
          '5': 5,
          '6': 6,
          '7': 7,
          '8': 8,
          '9': 9,
          '10': 10,
        }),
        pageCount: figma.enum('pageCount', {
          '1': 1,
          '2': 2,
          '3': 3,
          '4': 4,
          '5': 5,
          '6': 6,
          '7': 7,
          '8': 8,
          '9': 9,
          '10': 10,
        }),
      }),
    },
    example: ({showPages, pages}) => (
      <Pagination showPages={showPages} pageCount={pages.pageCount} currentPage={pages.currentPage} />
    ),
  },
)

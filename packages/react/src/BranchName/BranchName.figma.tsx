import BranchName from './BranchName'
import figma from '@figma/code-connect'

figma.connect(
  BranchName,
  'https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=3655-7208',
  {
    props: {
      label: figma.textContent('branch_name'),
      as: figma.enum('type', {
        text: 'span',
        link: undefined,
      }),
    },
    example: ({as, label}) => <BranchName as={as}>{label}</BranchName>,
  },
)

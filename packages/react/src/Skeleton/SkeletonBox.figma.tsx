import {SkeletonBox} from './'
import figma from '@figma/code-connect'

figma.connect(
  SkeletonBox,
  'https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=36445-82',
  {
    // @ts-ignore: needs comment for figma code connect
    example: () => <SkeletonBox height={/* set height */} width={/* set height */} />,
  },
)

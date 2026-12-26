import {SkeletonText} from '../experimental'
import figma from '@figma/code-connect'

const props = {
  size: figma.enum('size', {
    display: 'display',
    titleLarge: 'titleLarge',
    titleMedium: 'titleMedium',
    titleSmall: 'titleSmall',
    bodyLarge: 'bodyLarge',
    bodyMedium: 'bodyMedium',
    bodySmall: 'bodySmall',
    subtitle: 'subtitle',
  }),
}

figma.connect(
  SkeletonText,
  'https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=30013-6946',
  {
    props,
    example: ({size}) => <SkeletonText size={size} />,
  },
)

figma.connect(
  SkeletonText,
  'https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=30013-6984',
  {
    props,
    variant: {lines: '2'},
    example: ({size}) => (
      <div>
        <SkeletonText size={size} />
        <SkeletonText size={size} />
      </div>
    ),
  },
)

figma.connect('https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=30013-6984', {
  props,
  variant: {lines: '3'},
  example: ({size}) => (
    <div>
      <SkeletonText size={size} />
      <SkeletonText size={size} />
      <SkeletonText size={size} />
    </div>
  ),
})

figma.connect('https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=30013-6984', {
  props,
  variant: {lines: '4'},
  example: ({size}) => (
    <div>
      <SkeletonText size={size} />
      <SkeletonText size={size} />
      <SkeletonText size={size} />
      <SkeletonText size={size} />
    </div>
  ),
})

figma.connect('https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=30013-6984', {
  props,
  variant: {lines: '5'},
  example: ({size}) => (
    <div>
      <SkeletonText size={size} />
      <SkeletonText size={size} />
      <SkeletonText size={size} />
      <SkeletonText size={size} />
      <SkeletonText size={size} />
    </div>
  ),
})

import {Banner} from '..'
import figma from '@figma/code-connect'

const componentProps = {
  secondaryAction: figma.boolean('secondaryAction?', {
    true: figma.children('Secondary'),
    false: undefined,
  }),
  leadingVisual: figma.instance('leadingVisual'),
  primaryAction: figma.boolean('primaryAction?', {
    true: figma.children('Primary'),
    false: undefined,
  }),
  variant: figma.enum('variant', {
    warning: 'warning',
    critical: 'critical',
    success: 'success',
    info: 'info',
    upsell: 'upsell',
  }),
  hideTitle: figma.boolean('title?', {
    true: false,
    false: true,
  }),
  description: figma.textContent('Body'),
  title: figma.boolean('title?', {
    true: figma.textContent('Title'),
    false: figma.textContent('Body'),
  }),
  dismissible: figma.boolean('dismissible?', {
    true: () => {},
    false: undefined,
  }),
}

figma.connect(Banner, 'https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=34303-2712', {
  props: componentProps,
  example: ({dismissible, variant, leadingVisual, secondaryAction, primaryAction, description, title, hideTitle}) => (
    <Banner
      hideTitle={hideTitle}
      title={title}
      description={description}
      leadingVisual={leadingVisual}
      variant={variant}
      onDismiss={dismissible}
      primaryAction={primaryAction}
      secondaryAction={secondaryAction}
    />
  ),
})

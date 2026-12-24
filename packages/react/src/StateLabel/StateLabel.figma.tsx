import {StateLabel} from '..'
import figma from '@figma/code-connect'

figma.connect(
  StateLabel,
  'https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=18959-64962',
  {
    props: {
      size: figma.enum('size', {
        small: 'small',
        normal: 'medium',
      }),
      status: figma.enum('status', {
        draft: 'issueDraft',
        open: 'issueOpened',
        closed: 'issueClosed',
        'not planned': 'issueClosedNotPlanned',
        unavailable: 'unavailable',
        archived: 'archived',
      }),
      text: figma.textContent('Label'),
    },
    variant: {variant: 'issue'},
    example: ({text, size, status}) => (
      <StateLabel size={size} status={status}>
        {text}
      </StateLabel>
    ),
  },
)

figma.connect(
  StateLabel,
  'https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=18959-64962',
  {
    props: {
      size: figma.enum('size', {
        small: 'small',
        normal: 'medium',
      }),
      status: figma.enum('status', {
        draft: 'draft',
        open: 'pullOpened',
        closed: 'pullClosed',
        merged: 'pullMerged',
        queued: 'pullQueued',
        unavailable: 'unavailable',
        archived: 'archived',
      }),
      text: figma.textContent('Label'),
    },
    variant: {variant: 'pull request'},
    example: ({text, size, status}) => (
      <StateLabel size={size} status={status}>
        {text}
      </StateLabel>
    ),
  },
)

figma.connect(
  StateLabel,
  'https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=18959-64962',
  {
    props: {
      size: figma.enum('size', {
        small: 'small',
        normal: 'medium',
      }),
      status: figma.enum('status', {
        open: 'alertOpened',
        fixed: 'alertFixed',
        dismissed: 'alertDismissed',
        closed: 'alertClosed',
      }),
      text: figma.textContent('Label'),
    },
    variant: {variant: 'alert'},
    example: ({text, size, status}) => (
      <StateLabel size={size} status={status}>
        {text}
      </StateLabel>
    ),
  },
)

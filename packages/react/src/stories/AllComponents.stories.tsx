/// <reference types="vite/client" />
import type React from 'react'
import LinkTo from '@storybook/addon-links/react'
import {clsx} from 'clsx'

import preview from '../../.storybook/preview'
import {
  Critical as BannerCritical,
  Success as BannerSuccess,
  Warning as BannerWarning,
} from '../Banner/Banner.features.stories'
import {
  Danger as ButtonDanger,
  Disabled as ButtonDisabled,
  Invisible as ButtonInvisible,
  Primary as ButtonPrimary,
} from '../Button/Button.features.stories'
import {
  Accent as LabelAccent,
  Attention as LabelAttention,
  Danger as LabelDanger,
  Done as LabelDone,
  Severe as LabelSevere,
  Success as LabelSuccess,
} from '../Label/Label.features.stories'
import {
  Draft as StateLabelDraft,
  IssueClosed as StateLabelIssueClosed,
  PullClosed as StateLabelPullClosed,
  PullMerged as StateLabelPullMerged,
} from '../StateLabel/StateLabel.features.stories'
import classes from './AllComponents.stories.module.css'

const meta = preview.meta({
  title: 'Playground/All Components',
  parameters: {
    controls: {disable: true},
  },
})

type StoryArgs = Record<string, unknown>

interface StoryInput {
  readonly args?: StoryArgs
  readonly component?: unknown
  readonly render?: unknown
}

interface ComponentStory {
  readonly input: StoryInput
  readonly meta: {readonly input: StoryInput & {readonly title?: string}}
}

interface GalleryItem {
  readonly name: string
  readonly title: string
  readonly stories: ReadonlyArray<ComponentStory>
}

// Every component's own `Default` story. Files with a suffix, such as `.features.stories.tsx`, are left out.
const storyModules = import.meta.glob<{readonly Default?: ComponentStory}>(
  ['../**/*.stories.tsx', '!../**/*.*.stories.tsx', '!./**'],
  {eager: true},
)

// Components that need more than their `Default` story to show how they look
const variants: Readonly<Record<string, ReadonlyArray<ComponentStory>>> = {
  'Components/Banner': [BannerSuccess, BannerWarning, BannerCritical],
  'Components/Button': [ButtonPrimary, ButtonDanger, ButtonInvisible, ButtonDisabled],
  'Components/Label': [LabelAccent, LabelSuccess, LabelAttention, LabelSevere, LabelDanger, LabelDone],
  'Components/StateLabel': [StateLabelIssueClosed, StateLabelPullMerged, StateLabelPullClosed, StateLabelDraft],
}

// These have nothing of their own to look at: they announce messages to screen readers, or are an internal template
const hiddenComponents: ReadonlySet<string> = new Set(['AriaAlert', 'AriaStatus', 'Announce', 'CSSComponent'])

// These need the full width of the page
const wideComponents: ReadonlySet<string> = new Set([
  'ActionBar',
  'Banner',
  'Blankslate',
  'DataTable',
  'Header',
  'PageHeader',
  'PageLayout',
  'Pagination',
  'SplitPageLayout',
  'Timeline',
  'UnderlineNav',
  'UnderlinePanels',
])

const groups: ReadonlyArray<{readonly name: string; readonly components: ReadonlyArray<string>}> = [
  {name: 'Actions', components: ['Button', 'IconButton', 'LinkButton', 'ButtonGroup', 'Link', 'ActionBar']},
  {
    name: 'Forms',
    components: [
      'FormControl',
      'TextInput',
      'Textarea',
      'Select',
      'Autocomplete',
      'Checkbox',
      'CheckboxGroup',
      'Radio',
      'RadioGroup',
      'ToggleSwitch',
      'SegmentedControl',
    ],
  },
  {
    name: 'Navigation',
    components: [
      'Header',
      'UnderlineNav',
      'UnderlinePanels',
      'Tabs',
      'SubNav',
      'Breadcrumbs',
      'Pagination',
      'NavList',
      'TreeView',
    ],
  },
  {
    name: 'Labels and status',
    components: ['Label', 'LabelGroup', 'StateLabel', 'IssueLabel', 'TopicTag', 'Token', 'CounterLabel', 'BranchName'],
  },
  {
    name: 'Feedback',
    components: [
      'Banner',
      'InlineMessage',
      'Blankslate',
      'ProgressBar',
      'Spinner',
      'SkeletonBox',
      'SkeletonText',
      'SkeletonAvatar',
    ],
  },
  {
    name: 'Content and data',
    components: [
      'Heading',
      'Text',
      'Truncate',
      'RelativeTime',
      'KeybindingHint',
      'Avatar',
      'AvatarStack',
      'Card',
      'Details',
      'ActionList',
      'FilteredActionList',
      'Timeline',
      'DataTable',
    ],
  },
  {
    name: 'Menus, dialogs and overlays',
    components: [
      'ActionMenu',
      'SelectPanel',
      'AnchoredOverlay',
      'Dialog',
      'ConfirmationDialog',
      'Popover',
      'TooltipV2',
    ],
  },
  {name: 'Layout', components: ['PageHeader', 'Stack', 'ScrollableRegion', 'Hidden', 'PageLayout', 'SplitPageLayout']},
]

const items: ReadonlyArray<GalleryItem> = Object.values(storyModules)
  .flatMap(({Default}) => {
    const title = Default?.meta.input.title
    if (!Default || !title || !/^(Experimental\/)?Components\//.test(title)) return []

    const name = title.split('/').at(-1) ?? title
    return hiddenComponents.has(name) ? [] : [{name, title, stories: [Default, ...(variants[title] ?? [])]}]
  })
  .sort((a, b) => a.title.localeCompare(b.title))

const groupedNames = new Set(groups.flatMap(group => group.components))

// A new component appears under "Other" until it is added to a group
const sections = [
  ...groups.map(group => ({
    name: group.name,
    items: group.components.flatMap(component => items.filter(item => item.name === component)),
  })),
  {name: 'Other', items: items.filter(item => !groupedNames.has(item.name))},
].filter(section => section.items.length > 0)

const StoryPreview = ({story}: {story: ComponentStory}) => {
  const Preview = (story.input.render ?? story.meta.input.component) as React.ComponentType<StoryArgs>
  return <Preview {...story.meta.input.args} {...story.input.args} />
}

export const AllComponents = meta.story(() => (
  <div className={classes.Page}>
    <h1 className={classes.PageTitle}>All components</h1>
    {sections.map(section => (
      <section key={section.name} className={classes.Section}>
        <h2 className={classes.SectionTitle}>{section.name}</h2>
        <div className={classes.Grid}>
          {section.items.map(item => (
            <div key={item.title} className={clsx(classes.Item, wideComponents.has(item.name) && classes.ItemWide)}>
              <h3 className={classes.ItemTitle}>
                <LinkTo title={item.title} name="Default">
                  {item.name}
                </LinkTo>
                {item.title.startsWith('Experimental/') && <span className={classes.ItemNote}> Experimental</span>}
              </h3>
              <div className={classes.ItemPreview}>
                {item.stories.map((story, index) => (
                  <div key={index} className={classes.Variant}>
                    <StoryPreview story={story} />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    ))}
  </div>
))

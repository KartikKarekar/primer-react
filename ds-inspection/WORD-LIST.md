# Shared word list: Primer

_Started 2026-12-24. When Figma, code and docs use different words, this page says which word means what, and whether the difference is accepted._

## Accepted differences

| Idea                  | Figma                               | Code                              | Docs                                                                 | Why they differ                                                                                                                                        |
| :-------------------- | :---------------------------------- | :-------------------------------- | :------------------------------------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------- |
| Standard button       | `secondary`                         | `default`                         | "Secondary" in the Button guidelines, `default` on the overview page | "Secondary" shows designers its importance next to "primary". "Default" is what a developer gets without choosing.                                     |
| Closing a Banner      | `dismissible?`                      | `onDismiss`                       | "Dismissible" and "Dismissable" on the Banner page                   | Figma needs an on/off switch. Code needs the action to run, and shows the close button when there is one.                                              |
| Dialog portrait sizes | `medium-portrait`, `large-portrait` | `width="medium"`, `width="large"` | Same as code                                                         | Figma has one `size`; code sets `width` and `height` separately. Figma's portrait heights have no exact match in code, so only the width is passed on. |

**Standard button applies to:** Button, LoadingButton, IconButton and ButtonGroup in Figma. In code, LoadingButton is `Button` with `loading`, and ButtonGroup has no `variant`; each Button inside it has its own.

**If you write code:** never use `variant="secondary"` on a button. It doesn't exist. Use `default`, or leave `variant` out.

**Not the same thing:** Label and CounterLabel have a real `secondary` value in code. "Secondary action" on Banner and Blankslate is the button's role, not its style.

**Banner's `narrow?` in Figma:** the narrow-screen layout. Code applies it by itself, so there is no prop to set. It is not `layout="compact"`, which reduces the padding.

**Dialog sizes are widths:** `small` 296px, `medium` 320px, `large` 480px, `xlarge` 640px, the same in Figma, code and docs. Before 2026-12-24, Figma's centered dialogs used each name one step too wide. Figma's 960px dialog has no name in code; use `width="960px"`.

## Words for "something is wrong"

These match across Figma and code. Each has its own job.

| Word       | Use it for                                | Example                         |
| :--------- | :---------------------------------------- | :------------------------------ |
| `danger`   | Destructive actions, and the red colors   | Delete button, `fgColor-danger` |
| `critical` | Messages about a failure or possible loss | Banner, InlineMessage           |
| `error`    | A form field that was filled in wrongly   | TextInput, Select, Textarea     |

SelectPanel messages use `error`, not `critical`, in both Figma and code. Don't use `invalid`; it was renamed to `error` in Figma on 2026-12-24.

## Not decided yet

- `warning` (Banner, InlineMessage) and `attention` (Label, color tokens)
- `pressed` (Figma) and `active` (color tokens)

## Adding an accepted difference

1. Add a row here with the reason.
2. If Code Connect translates it, add it to `accepted-differences.json`.
3. Run `node ds-inspection/scripts/check-figma-names.mts` from the repo root. It should show as `[accepted]`.

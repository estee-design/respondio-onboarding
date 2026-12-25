# Component instructions

Use this file to build a new onboarding screen. It is written for designers, engineers and AI coding tools. You should not need to ask anyone or open the component source.

To see every component, state and token, and try them out, open [Storybook](https://respondio-onboarding-sandy.vercel.app/storybook).

## The rules

1. **Only use the components in this file.** Five carry the onboarding: Button, ChecklistItem, OptionCard, CoachMark and Conversation. The [supporting parts](#supporting-parts) are the plain pieces around them. Do not write your own button, field, card, list item, menu, pop-up or chat. The token check fails if a screen does.
2. **Do not write new styles.** No new CSS files, no `style={}`, no `className` on a component. Components do not accept `className` or `style`.
3. **Arrange the page with the shared layout classes** in `screens/layout.module.css`. The list is in [Page layout](#page-layout).
4. **Never type a raw colour, size, time or layer.** Use the names in `tokens/tokens.css`. Do not use the `--dls-` names in `tokens/respondio.css` directly. They hold the values measured in Respond.io.
5. **One primary button on the screen at a time.** Everything else is `secondary` or `quiet`. Two screens are exceptions. In the practice Inbox, Send in the chat and Connect channel in the top bar are both primary. In the onboarding checklist, each open step keeps the main button it has in Respond.io. On any other screen with a `Conversation`, Send is the primary button, so the button that finishes the step is `secondary`.
6. **If something is missing, stop and ask for it.** Do not build a one-off version. See [When something is missing](#when-something-is-missing).

## Start a screen

Put the screen in its own folder inside `screens/`. Import only from these places:

```tsx
import { Button, ChecklistItem, CoachMark, Conversation, Icon, OptionCard } from '../../components';
// Supporting parts come from the same place, for example TextField or Dialog.
import styles from '../layout.module.css';
```

The app already loads the font, `tokens/tokens.css` and `components/base.css`. Do not import them again.

Every normal page has the same shape:

```tsx
export function ExampleScreen({ onBack }: { onBack: () => void }) {
  return (
    <>
      <div className={styles.back}>
        <Button variant="quiet" onClick={onBack}>
          <Icon name="back" small />
          Back
        </Button>
      </div>
      <main className={styles.page}>
        <div className={styles.intro}>
          <h1 className={styles.title} tabIndex={-1}>
            One clear title
          </h1>
          <p className={styles.lead}>One sentence that says what happens here.</p>
        </div>
        {/* Components go here */}
      </main>
    </>
  );
}
```

Keep `tabIndex={-1}` on the `h1`. The app moves focus there when the screen opens, so screen readers read the title first.

## Page layout

These classes only decide where things sit. They already work on desktop and phone, so no breakpoints are needed.

| Class | Put it on | Use it for |
| --- | --- | --- |
| `back` | `div` before `main` | Holds the Back button |
| `page` | `main` | The main column, with space between its children |
| `intro` | `div` | Groups the title and lead |
| `title` | `h1` | The page title. One per screen |
| `lead` | `p` | One sentence under the title |
| `list` | `ol` | A list of regular `ChecklistItem`s |
| `steps` | `ol` | A row of compact `ChecklistItem`s |
| `section` | `section` | A part of the page with its own heading |
| `heading` | `h2` | The heading of a section |
| `text` | `p` | Normal text in a section, including warnings |
| `options` | `div` with `role="group"` | A stack of `OptionCard`s |
| `needs` | `ul` | A plain bullet list |
| `callout` | `div` | A blue box for what people need to know or prepare |
| `actions` | `div` | A row of `Button`s, with an optional `hint` |
| `hint` | `p` | Small supporting text that people can skip. It can stand alone or sit in `actions` |

The other classes in that file belong to the practice Inbox, the welcome pop-up and the product frame. Do not use them on normal pages.

`screens/AppShell.tsx` adds the product frame and the space around a page, and `screens/ChannelPage.tsx` adds the WhatsApp column beside the setup steps. The app or the story puts them around a screen, so a new page does not add them itself.

The small pictures in the checklist and the pop-ups are drawings with made-up chats, such as `AgentPicture`. They are decorative, so they are not components.

## Tokens

You only need tokens when changing a component or the shared layout. A new screen should not need them.

| For | Use |
| --- | --- |
| Normal text, secondary text | `--color-text`, `--color-text-muted` |
| Page background, card background | `--color-canvas`, `--color-surface` |
| Lines between areas, lines around controls | `--color-border`, `--color-border-strong` |
| Shadow under a card, under a menu, under a pop-up, on a focused reply box | `--shadow-card`, `--shadow-menu`, `--shadow-popover`, `--shadow-focus` |
| Main action, selected background | `--color-action`, `--color-action-soft` |
| Blue text on white or grey | `--color-text-action` |
| Finished | `--color-success`, `--color-success-soft` |
| Space inside a group of related things | `--space-2` or `--space-3` |
| Space inside a card | `--space-4` or `--space-5` |
| Space between sections | `--space-8` |
| Text sizes | `--font-size-small`, `--font-size-body`, `--font-size-heading`, `--font-size-title` |

## Motion

Motion shows what just changed. Components already include it, so a new screen should not add any.

| Change | Motion | Token |
| --- | --- | --- |
| A button is pressed, a menu opens | Small change in size | `--duration-press` |
| A menu closes | Fade | `--duration-leave` |
| A step is done, a message arrives, a choice changes | Fade, sometimes with a small move | `--duration-medium` |
| A checklist row opens | Height | `--duration-expand` |
| The progress bar fills | Width | `--duration-fill` |

A button shows its name unless its icon is familiar, such as close, menu or back. The other exception is `Banner` on phones, where the bar itself is the button.

Never make people wait for motion, and never move something that was already there when the screen opened. Loop only while something is happening, such as typing or connecting. The tokens turn motion off for people who ask their device for less motion.

## Icons

Every icon comes from [Tabler Icons](https://tabler.io/icons) through `Icon`, by name: `<Icon name="back" />`. Use `small` next to text. `tile="blue"` or `tile="purple"` puts it on a soft square, for lists of features.

| For | Names |
| --- | --- |
| Moving around | `back`, `next`, `down`, `close`, `menu` |
| Actions | `play`, `send`, `sparkle`, `link`, `phone`, `add`, `search`, `update` |
| Status | `tick`, `ticks`, `circle-tick`, `circle-tick-filled`, `info` |
| People and chats | `person`, `people`, `mine`, `contacts`, `chats`, `inbox`, `agent`, `ai` |
| Product areas | `guide`, `broadcast`, `workflow`, `reports` |
| Drawn pictures only | `pointer` |

To add one, add it to the list in `components/Icon/Icon.tsx`. Icons are always decorative, so the control needs its own text or `aria-label`. Channel logos use `ChannelIcon`.

## Components

### Button

**Use it for** an action: open, save, send, go back.

**Do not use it for** choosing one of several options. Use `OptionCard`.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `children` | text, with an optional `Icon` | required | Start with a verb: "Explore now". |
| `variant` | `primary`, `secondary`, `quiet`, `ai`, `link` | `secondary` | `primary` is the one main action. `quiet` is for low-priority actions, such as Back. `ai` is Respond.io's purple, only for setting up AI. `link` is for an action that reads as part of the text |
| `iconOnly` | boolean | `false` | A square button for one `Icon`. Always give it an `aria-label` |
| `onDark` | boolean | `false` | With `quiet` only: light words for a dark surface |
| `loading` | boolean | `false` | Shows a spinner, blocks presses and keeps keyboard focus. Change the label too: "Connecting" |
| `disabled` | boolean | `false` | Say nearby why it is off, in a `hint` |
| `type` | `button`, `submit` | `button` | Use `submit` inside a form |

It also accepts normal button attributes, such as `onClick` and `aria-label`.

**States:** default, hover, pressed, focus, loading, disabled.

```tsx
<div className={styles.actions}>
  <Button variant="primary" loading={saving} onClick={save}>
    {saving ? 'Saving' : 'Save details'}
  </Button>
  <Button onClick={skip}>Skip for now</Button>
</div>
```

### ChecklistItem

**Use it for** steps done in order, where people need to see what is finished and what is next.

**Do not use it for** choices (use `OptionCard`) or plain bullet lists (use the `needs` class).

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `step` | number | required | Its position in the list, starting at 1. Compact rows show it, and a tick replaces it when done |
| `ticked` | true or false | true when `done` | False keeps a done step grey. Turn it on once the step is on screen, so people see the tick appear |
| `title` | text | required | Start with a verb. For compact rows, use three words or fewer so the row fits on one line on a laptop |
| `detail` | text | none | One short sentence. Regular size only |
| `status` | `todo`, `current`, `done` | `todo` | Only one item is `current` at a time |
| `size` | `regular`, `compact` | `regular` | `compact` is a one-line progress row. On phones only the current one shows its name |
| `children` | any content | none | What the step needs between its detail and its buttons, such as a list or a form. Regular size only |
| `picture` | decorative content | none | Shown beside the detail on wide screens. Regular size only |
| `pictureSize` | `square`, `wide` | `square` | `wide` gives the picture half of the row |
| `action` | `Button`s | none | Regular size only. Buttons only, not other content. Primary on the `current` item, secondary on the others, such as "Practise again" on a finished one |

**States:** not started, current, done, each in both sizes. Regular items with a `detail`, `children` or `action` open and close. The current one starts open. One that becomes done while it is open closes.

It renders an `li`, so its parent must be an `ol`.

```tsx
<ol className={styles.list}>
  <ChecklistItem step={1} status="done" title="Create your account" />
  <ChecklistItem
    step={2}
    status="current"
    title="Answer a practice customer"
    detail="Answer a sample chat and try the main Inbox tools."
    action={
      <Button variant="primary" onClick={open}>
        Explore now
      </Button>
    }
  />
  <ChecklistItem step={3} title="Connect your real channels" />
</ol>
```

### OptionCard

**Use it for** choosing one thing from a short list.

**Do not use it for** starting an action (use `Button`) or choosing several things at once. It does not support multiple selection.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `title` | text | required | The choice, in a few words |
| `detail` | text | none | One line that helps people choose. Compact cards cut long text short |
| `selected` | boolean | `false` | Your screen decides which card is selected |
| `onSelect` | function | none | Called when the card is pressed |
| `size` | `regular`, `compact`, `row` | `regular` | `compact` is for lists inside a panel. `row` is one line, for rows that filter a list, such as folders |
| `icon` | `Icon` or emoji | none | Before the title. `row` size only |
| `initials` | one or two letters | none | Replaces the round marker. For people and chats |
| `meta` | text | none | A short label on the right, such as a time or a count |
| `badge` | `ChannelIcon` | none | A small mark on the circle. Needs `initials` |
| `footer` | short content | none | A line under the detail. Compact size only |

**States:** default, hover, pressed, focus, selected.

Put the cards in a labelled group, so screen readers announce the question.

```tsx
<section className={styles.section}>
  <h2 id="who-heading" className={styles.heading}>
    Who will connect WhatsApp?
  </h2>
  <div className={styles.options} role="group" aria-labelledby="who-heading">
    <OptionCard title="Someone on my team" selected={who === 'team'} onSelect={() => setWho('team')} />
    <OptionCard title="I will do it" selected={who === 'me'} onSelect={() => setWho('me')} />
  </div>
</section>
```

### CoachMark

**Use it for** pointing at one real control and saying what to do with it.

**Do not use it for** errors, warnings or information people must read. It is a hint, and people can skip it. Never open two at once.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `children` | the control | required | The guide wraps the control and points at it |
| `open` | boolean | required | Shows or hides the guide. The control works either way |
| `spotlight` | boolean | `false` | Dims and blocks the rest of the page. Use it only for a short guided start, and always with `onSkip` |
| `onBack`, `onNext`, `onSkip` | functions | none | Each one adds its button. Leave out `onBack` on the first step. Next says "Got it!" on the last step. Escape also skips a spotlight guide |
| `quiet` | boolean | `false` | Hides the text but keeps the page dimmed, for example while the control's own menu is open |
| `title` | text | required | Start with a verb: "Choose Hot Lead" |
| `text` | text | none | Why it helps, in one short sentence |
| `step`, `total` | numbers | none | Give both, with `onNext`. The count shows in that button: "Next (2/3)" |
| `placement` | `bottom`, `bottom-end`, `top-end` | `bottom` | The `-end` ones line up with the control's right edge. Use `top-end` for controls at the bottom of the screen |

**States:** below, below at the right edge, above, last step, spotlight, closed.

Next must never mark a task as done. Only doing the task does that.

Leave space on the side where the guide opens. On wide screens it covers what is there.

```tsx
<CoachMark
  open={guiding}
  spotlight
  step={1}
  total={2}
  title="Choose who replies"
  text="Pick a teammate, or take this one yourself."
  onNext={next}
  onSkip={stop}
>
  <Button onClick={assign}>Assign</Button>
</CoachMark>
```

### Conversation

**Use it for** showing one chat with a customer and letting the user reply.

**Do not use it for** notes, comments or help chat.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `contactName` | text | required | The customer |
| `channel` | text | required | Where they write from, such as "WhatsApp" |
| `messages` | list of messages | required | Each has `id`, `from` (`customer`, `team` or `system` for events), `text` and `time` |
| `channelIcon` | `ChannelIcon` | none | Shown on the customer's circle and in the reply box |
| `controls` | content | none | Controls for this chat, at the right of the header |
| `onBack` | function | none | Adds a back arrow on phones only. Use it when the chat list is a separate view there |
| `onSend` | function | none | Receives the text. Your screen adds it to `messages` |
| `note` | text | required | Shown under the name. Always use it to say when a chat is not real |
| `suggestedReply` | text | none | Adds a button that fills in the reply box |
| `typing` | boolean | `false` | Shows that the customer is writing |
| `guide` | `CoachMark` props | none | Points a guide at the reply box |

**States:** waiting for a reply, reply box hover, reply box focus, with a guide, with controls, with a back arrow, customer typing, with events.

**When the reader plays the customer**, for example to try an AI Agent, swap the sides: their messages are `from: 'team'`, so they appear on the right as "You", and the answers are `from: 'customer'`. Put the name of the one who answers in `contactName`, and "Practice chat" in both `channel` and `note`. Say above the chat who they are playing, because the box still says "Write a reply".

It has its own `h2`, buttons and scrolling. One of its buttons is primary, so do not add another primary button beside it.

```tsx
<Conversation
  contactName="Aisha Rahman"
  channel="WhatsApp"
  note="Practice chat"
  messages={messages}
  suggestedReply="Hi Aisha! Yes, we have two left."
  onSend={(text) => setMessages([...messages, { id: crypto.randomUUID(), from: 'team', text, time: 'Now' }])}
/>
```

## Supporting parts

Plain pieces that the prototype needs around the five. Use them as they are. They follow the same rules: no `className`, no `style`.

| Part | Use it for | Main props |
| --- | --- | --- |
| `TextField` | One line of text in a form | `label`, `error`, and normal input attributes. Set `error` when people submit, not while they type, and say what to do |
| `Select` | One choice from a short list in a form | `label`, `placeholder`, `options`, `value`, `onChange` |
| `Menu` | A few `OptionCard`s, or details to read, that open from a button | `name` (read aloud), `value` (shown), `icon`, `align`. `children` is a function that gets `close`. `heading` adds a title and a close button |
| `Dialog` | A short stop before people go on | `title`, `children`, `actions`, `onClose`. `look` is `light` for a large window, `dark` for a short message, `page` for the menu on phones. It is open while it is on the page. One at a time |
| `Toast` | A short answer to something people just pressed | `text`, and a `count` that goes up each time. Never for something people must read |
| `Banner` | The title and the one action of the practice Inbox | `title`, `icon`, `action`, `onAction`, `extra`, `menu`. Not for normal pages |
| `NavItem` | Moving between areas of the product | `href`, `icon`, `name`, `current`, `size`. Only in the product frame |
| `ProgressBar` | How much of a list is done | `value`, `max`, `label`, `size`. Write the numbers beside it |
| `Tag` | A short label, such as a stage | `emoji`, `tone`. It cannot be pressed |
| `Avatar` | A person or a chat | `initials`, `badge`, `size`. `OptionCard` and `Conversation` already include it |
| `Placeholder` | Something the real product has and this screen does not need | `kind`, `badge` |

Every state is in Storybook, under Supporting parts.

```tsx
<TextField label="Email Address" type="email" error={wrong ? 'Enter a full email address, like name@company.com' : undefined} />
<Select label="Access Level" placeholder="Select access level" options={levels} value={level} onChange={setLevel} />
```

## Screens with several steps

A compact `ChecklistItem` only shows its name, so the content of a step goes in a `section` below the row. Show one step at a time.

```tsx
<ol className={styles.steps}>
  <ChecklistItem size="compact" step={1} title="Choose a number" status="done" />
  <ChecklistItem size="compact" step={2} title="Get details ready" status="current" />
</ol>
<section className={styles.section}>
  <h2 ref={stepHeading} className={styles.heading} tabIndex={-1}>
    Step 2 of 2: Get details ready
  </h2>
  <p className={styles.text}>What to do in this step.</p>
  <div className={styles.actions}>
    <Button variant="primary" onClick={finish}>
      I have everything
    </Button>
    <Button variant="quiet" onClick={goBack}>
      Back to step 1
    </Button>
  </div>
</section>
```

- The "Back" at the top leaves the screen. "Back to step 1" goes back one step and keeps the answers.
- When everything is finished, remove both and leave one primary button.
- A step can ask two short questions. Give each its own `section` and `h2`, and put one Continue button after the last one.

## Warnings

There is no warning component. Until there is one:

- Put the warning in a `text` paragraph next to the choice it is about, never in a `hint`.
- Start with what to do or not do: "Do not delete anything yet."
- If the choice cannot work, turn off the button that would let people carry on, and offer a safe choice.
- If the choice is allowed but has a risk, show the warning and keep the button on. Do not add a second button to confirm it.

## Words

- Write "Respond.io" with a capital R.
- Use plain, short words. Say what is needed before people start.
- Use sentence case for titles and buttons.
- Say clearly when something is practice or not real. If you make up sample text, such as opening hours, call it a sample on the screen.
- When something was turned on, say on the finished screen how to turn it off, or ask if the brief does not say.
- Do not guess who is reading. An owner or a teammate may open the same screen, so avoid words like "your boss".

## Behaviour every screen needs

- **Status messages:** put changing text, such as "Copied", in a `p` with `role="status"` that is always on the page. Screen readers miss it if the whole element appears at once.
- **When the title changes** after a step is finished, move focus to the `h1`. When only the step changes, move focus to that step's `h2`, which needs `tabIndex={-1}`.
- **Progress:** save a result as soon as it happens, not when people press the next button. Keep what people did when they leave a screen and come back: hold it in `src/App.tsx` and pass it to the screen as props. It does not need to survive a page reload.
- **When a pressed button disappears**, move focus to the text or heading that replaced it.
- **Back:** return people to the screen they came from, and name that screen on the button if there is more than one.
- **Waiting:** show `loading` on the button that was pressed. Clear any timers when the screen closes.
- **Keyboard:** everything must work with Tab, Enter and Space. The components already do this.

## Check your screen

```sh
npm run build
```

This checks types, fails if a raw value, `style={}` or a hand-made control is used, and builds the prototype and Storybook. Then check by hand:

- [ ] Only components from this file, and no new CSS
- [ ] One primary button at a time
- [ ] Works at 375px and 1440px wide with no sideways scrolling
- [ ] Works with the keyboard only
- [ ] Every state can be reached: nothing chosen, waiting, finished

## When something is missing

Do not work around it. Open a GitHub issue that says:

1. What the person using the screen is trying to do
2. Which component came closest, and what it could not do
3. A sketch or screenshot, if you have one

Until there is an answer, use the closest component as it is, or leave that part out. Say in your summary what you left out or changed.

**Known gaps:** there is no warning and no list where people can tick several items.

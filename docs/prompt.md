# The prompt for the second screen

The second screen is [`screens/second-screen/ConnectWhatsApp.tsx`](../screens/second-screen/ConnectWhatsApp.tsx). It is for the person who connects WhatsApp after the owner tried the sandbox: usually an admin, sometimes the owner.

To see and use it, open [Second screen in Storybook](https://respondio-onboarding-sandy.vercel.app/storybook/?path=/docs/second-screen-connect-whatsapp--docs). It is not part of the prototype's flow, which stays in the practice Inbox. There, Connect channel only says that it is not in this prototype.

**Tool:** Claude Code, in a new session that had not seen this project. It was told to read only [`components.md`](components.md), and it reported that it did not open the component source.

**To compare:** commit `8097fec` holds the screen exactly as the tool built it, before any correction.

## The exact prompt

````text
Build a new onboarding screen in this repository: /home/user/respondio-onboarding

Before you start, read docs/components.md in full and follow it exactly. It is the only guide you need. Use only the components and layout classes it lists. Do not read the files in components/, stories/ or screens/improved-step/, and do not read README.md or docs/decision-log.md. If the guide does not answer a question, do not guess silently: make the smallest reasonable choice and tell me about it at the end.

Create one file: screens/second-screen/ConnectWhatsApp.tsx
Do not change any other file, and do not commit.

It exports: ConnectWhatsApp({ onBack, onDone }: { onBack: () => void; onDone: () => void })

Who it is for: an admin or assistant. Their boss has already decided to use Respond.io and asked them to connect the company's WhatsApp. They have not seen Respond.io before. They want to finish the job without surprises.

What the screen does:

1. The title is "Connect WhatsApp". The lead says it takes about 10 to 15 minutes when everything is ready.
2. It shows three steps in order, and it is always clear which one is current:
   - Step 1, "Choose a phone number". Ask which number they will use. There are two choices: a number that is not on WhatsApp, or a number that is already on WhatsApp.
     - If the number is already on WhatsApp, warn them before they go further: to use it here, the current WhatsApp account on that number has to be deleted, so they should check with their boss first or use another number. They cannot continue with this choice.
     - If the number is not on WhatsApp, they can continue. It must be able to receive a text or call.
   - Step 2, "Check you have these ready": admin access to the business in Meta Business Suite, a public business website, and the legal company name and address. They confirm they have everything, or they copy a message that asks their boss for what is missing.
   - Step 3, "Log in to Meta". One button continues to Meta. This is a prototype, so do not open Meta: show the waiting state for about 1.5 seconds, then finish. Say on the screen that this is a prototype and no real account is connected.
3. When finished, the title changes to "WhatsApp is connected", all three steps show as done, and the main button is "Open the Inbox", which calls onDone.
4. "Back" at the top calls onBack. People can also go back from step 2 to step 1, and from step 3 to step 2, without losing their choice.

It must work on desktop and phone, with a keyboard, and with a screen reader.

When you finish, run "npm run typecheck" and "npm run check:tokens" and fix any errors. Then tell me: what you built, every question the guide did not answer, and anything you were unsure about.
````

## What worked without changes

- It used only the existing components and layout classes, with no new styles.
- It showed one primary button at a time and kept the choice when going back.
- It moved keyboard focus when the step changed, and it listed what the instructions did not answer.

## What was corrected

| Problem | Cause | Correction |
| --- | --- | --- |
| The screen said any number already on WhatsApp must have its account deleted | The prompt was wrong. Respond.io lets a [WhatsApp Business app number keep its app](https://respond.io/help/whatsapp/whatsapp-coexistence) | Split the choice into Business app and personal numbers. Each path lists its own requirements |
| The delete warning was small grey text | The instructions had no text style for important information | Added a `text` layout class and a "Warnings" section. The warning now starts with "Do not delete anything yet" |
| The three steps wrapped onto two lines on a laptop | Long step names, and no advice on length | Shortened the names and added a length rule |
| Keyboard focus was lost when "Continue to Meta" started loading | A fault in `Button`, not in the screen | `Button` now keeps focus while loading. Every screen that uses it gets the fix |
| "Back" still showed after WhatsApp was connected | The instructions did not cover finished screens | Removed it, and added the rule |
| "Open the Inbox" opened the practice Inbox without saying so | The tool could not know where the button leads | The note beside the button now says it |
| The screen said "your boss" to everyone | The prompt only described an admin, but the owner can open the same screen | The words now fit both. Added a rule to the guide |
| The connection was forgotten when people left without pressing "Open the Inbox" | The prompt asked for one callback, on that button | The screen now reports the connection as soon as it works, and stays finished when people come back. Added a rule to the guide |

The last two came from checking the whole flow later, not from the first review.

## How it held up when the design changed

All components were later restyled to match Respond.io, and the screens moved into the product's frame. This screen needed 13 new lines and 11 removed ones in that work: its old header became a Back button with an icon, and its list moved into a callout. Its buttons, choices and steps changed without touching the screen, because their styles live in the components and tokens.

## What this changed in the instructions

`components.md` now also covers screens with several steps, warnings, where focus goes when a step changes, when to use `text` or `hint`, the icon names, when to save progress, where Back goes, and words that fit every reader.

The updated instructions were then tested with another new session and a different screen. See [the second test](guide-test/README.md).

## Still open

- A warning component. For now, warnings are plain text. If more screens need them, it is worth adding one.
- A way to tick several items, so the message asking for help could list only what is missing.

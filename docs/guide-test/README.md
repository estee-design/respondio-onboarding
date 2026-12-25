# The second test of the component guide

**Question:** can an AI tool that has never seen this project build a good screen from [`components.md`](../components.md) alone?

**Answer:** yes, for everything the five components cover. The test also found nine questions the guide did not answer, and two faults in our own code. All are now fixed or listed as known gaps.

- **Date:** 2026-12-25
- **Tool:** Claude Code, in a new session with no knowledge of this project. It reported that it did not open the component source, other screens or the first prompt.
- **Screen:** "Set up an AI Agent". It was chosen because it differs from the [first test](../prompt.md). It needs two questions in one step, a risk that is allowed, a chat with the roles swapped, and a text field that does not exist.
- **Since then:** the guide gained a text field and other supporting parts, so some gaps found here are closed.
- **Result:** [`SetUpAgent.tsx`](SetUpAgent.tsx), exactly as the tool wrote it. It is evidence only and is not part of the prototype.

![The three steps and the finished screen](screen.png)

The picture was taken after the two faults below were fixed. The screen's own file did not change.

## What was checked

| Check | Result |
| --- | --- |
| Type check and token check | Passed the first time |
| Only the listed components and layout classes, no new styles | Yes |
| One primary button at a time | Yes, in every step |
| The whole flow with only the keyboard, both jobs, 1440px and 375px | Worked. Focus was lost after Send, which was our fault |
| Choices kept when going back | Yes |
| Sideways scrolling and script errors | None |
| Automatic accessibility check (axe) | Only the known one: white on the main blue is 4.45:1, and 4.5:1 is needed |
| A missing component | It did not build its own text field. It offered three names and said so |

Not tested: a real screen reader or a real phone.

## Faults found in our code

| Problem | Fix |
| --- | --- |
| Keyboard focus was lost after pressing Send in `Conversation` | Focus now goes back to the reply box. The practice Inbox gets the fix too |
| A page outside the WhatsApp setup touched the edges of the product frame, because only that setup added the space | The frame now adds it for every page |

## Questions the guide did not answer

| Question | What the tool did | The guide now says |
| --- | --- | --- |
| How do people type a name? | Offered three suggestions | The text field is a known gap, and suggestions are the way around it |
| How do you warn about a choice that is allowed? | Turned Continue off and added a "Keep any time" button | Show the warning and keep the button on. An extra button is not needed |
| Can the reader play the customer in `Conversation`? | Swapped the sides | Yes, swap the sides |
| What goes in `channel` when there is none? | "Practice chat" | "Practice chat" |
| Which button is primary beside a chat? | Kept Send as primary | Send. The button that finishes the step is secondary |
| Where is progress saved? | Inside the screen's own file | In `src/App.tsx`, passed in as props |
| Where does focus go when the pressed button disappears? | To the warning text | To what replaced it |
| Does the top "Back" stay on the finished screen? | Removed it | Already covered. The tool found the rule |
| Can a step ask two questions? | Used two sections | Yes, with one Continue button after the last |

It also raised two points about the words: the sample opening hours are made up, and the finished screen does not say how to turn the AI Agent off. The guide now covers both.

The updated guide has not been tested a third time.

## The exact prompt

````text
Build a new onboarding screen in this repository: /home/user/fresh-test

Before you start, read docs/components.md in full and follow it exactly. It is the only guide you need. Use only the components and layout classes it lists. Do not read the files in components/, stories/ or screens/, do not look at the git history, and do not read README.md, docs/prompt.md or docs/decision-log.md. If the guide does not answer a question, do not guess silently: make the smallest reasonable choice and tell me about it at the end.

Create one file: screens/ai-agent/SetUpAgent.tsx
Do not change any other file, and do not commit.

It exports: SetUpAgent({ onBack, onDone }: { onBack: () => void; onDone: () => void })

Who it is for: the owner or a teammate of a small shop. They already answer customers in Respond.io, and now want an AI Agent to take some of the work. They worry that it will say something wrong to a real customer.

What the screen does:

1. The title is "Set up an AI Agent". The lead says that nothing reaches real customers until they turn it on.
2. It shows three steps in order, and it is always clear which one is current:
   - Step 1, choose what the AI Agent does. Two choices: answer common questions, or collect contact details. They also give the AI Agent a name.
   - Step 2, choose when it replies. Two choices: only outside working hours, or at any time. If they choose any time, warn them that it will also answer while their team is online, so two answers could reach one customer.
   - Step 3, try it. They send a message in a practice chat as if they were a customer, and the AI Agent answers after about 1.5 seconds. After at least one answer they can turn the AI Agent on.
3. Turning it on takes about 1.5 seconds. Then the title changes to "Your AI Agent is on", all three steps show as done, and the main button is "Open the Inbox", which calls onDone.
4. "Back" at the top calls onBack. People can also go back one step at a time without losing their choices.

It must work on desktop and phone, with a keyboard, and with a screen reader.

When you finish, run "npm run typecheck" and "npm run check:tokens" and fix any errors. Then tell me: what you built, every question the guide did not answer, anything you were unsure about, and whether you opened any file you were told not to read.
````

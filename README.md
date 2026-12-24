# Improving respond.io onboarding

- **Prototype:** https://respondio-onboarding-sandy.vercel.app
- **Storybook:** https://respondio-onboarding-sandy.vercel.app/storybook
- **Decision log:** [docs/decision-log.md](docs/decision-log.md)

## Task 1: Find the problem

> **Draft.** Issues and ranking come from the recorded first run. Afterthoughts still to be added.

**How this was tested.** I signed up for a trial on 24 December 2026 and recorded the whole run on desktop, thinking aloud, before exploring the product. I played an impatient owner of a small team who already sells through a personal WhatsApp number. This is one person's run: it shows where a new user can get stuck, not how many do.

**What the run looked like**

| Moment | Time since opening sign-up |
| --- | --- |
| Opened the sign-up page | 0:00 |
| Reached the onboarding checklist | about 4 min |
| Opened the WhatsApp connection page | about 7 min |
| Reached the Inbox with a channel connected | about 33 min |

Times come from the recording timestamps and include short gaps between recordings, reading help articles and setting up a Meta account.

### Issue 1: Connecting WhatsApp tells owners to delete their account, and the check doesn't check

- **Where:** Onboarding checklist → Connect Channel → WhatsApp Business Platform (API) → "simple eligibility check".
- **What the user sees:** After choosing "I have a number on a personal WhatsApp account or the WhatsApp Business app", they read: "To use a number on a personal WhatsApp account, delete that account first." The main button is still "Continue with this number".
- **What goes wrong:**
  - The most alarming instruction in the flow arrives with no explanation of why, and no safe alternative for a personal number.
  - The check never says no. On my first pass I clicked "Continue with this number" within 5 seconds without taking in the warning, then "I will create one later". Step 1 showed a green "Valid phone number" and I reached "Connect With Facebook", with a personal number still in use and Meta business access not confirmed.
  - The next recording shows the same thing from the other side: choosing "I don't have a number to connect" and then "I will get a new number" also turns "Valid phone number" green.
  - That route offers "a free virtual number from Meta". The screen doesn't say what the help centre does: the number is [for testing only, not real customer chats](https://respond.io/help/whatsapp/whatsapp-business-api-quick-start). I took that route, and the success page didn't mention it either.
- **In my words:** "why it need me to delete that account" and "i will really quit at this step". I pressed Back five times on this page in about 80 seconds.
- **Who is affected:** Owners and managers of small teams whose customers already message a personal number.
- **Why it matters to them:** Deleting the account [removes their chats](https://respond.io/help/whatsapp/migrating-from-whatsapp-personal-or-whatsapp-business-app), and history can't be imported.
- **Why it matters to respond.io:** This is the first checklist task, and WhatsApp is marked "Popular". Someone who leaves here never sees the product work.

| The instruction | The tick that isn't a check |
| --- | --- |
| ![Eligibility check telling the user to delete their personal WhatsApp account first](docs/evidence/1a-delete-account-first.jpg) | ![Valid phone number shown in green while the page asks about Meta Business Suite access](docs/evidence/1b-valid-number-ticked.jpg) |

### Issue 2: Nothing shows the product working until a channel is connected

- **Where:** From the onboarding checklist to the Inbox.
- **What the user sees:** A checklist that starts with connecting a channel. It took about 33 minutes to reach the Inbox. The first conversation there was an automatic message from WhatsApp Business: "Continue setting up your account".
- **What goes wrong:** The question "will this help my daily work?" is only answered after the hardest setup step. There was no sample conversation to try. A five-step tour described features using pictures of a busy inbox, while mine said it was empty. The one real message sat under "Unassigned", outside the "Mine" view that opened first.
- **In my words:** "it should open up a sample ... to me if i don't have one".
- **Who is affected:** Every new user who wants to judge the product before committing, especially those stopped by Issue 1.
- **Why it matters to them:** They pay the full setup cost before knowing whether it is worth it.
- **Why it matters to respond.io:** The trial lasts 7 days, and people who are still comparing tools may leave before seeing any value.

| "Successfully connected", with no mention of the test number | The tour shows a busy inbox over an empty one |
| --- | --- |
| ![Success page after connecting a virtual WhatsApp number](docs/evidence/2a-connected-with-test-number.jpg) | ![Empty Inbox with a tour card showing sample conversations](docs/evidence/2b-empty-inbox-tour.jpg) |

### Issue 3: Sign-up asks for a lot before showing anything

- **Where:** Between "Start Free Trial" and the onboarding checklist.
- **What the user sees:** After choosing "Continue with Google", they must still set a password, enter an emailed code and complete three pages with seven required questions.
- **What goes wrong:** The Google option looks like the quick way in, but the extra steps remain. Nothing explains how the answers will be used.
- **In my words:** "it's like a extra step for me to go through the trial" and, at the business questions, "i hate this also".
- **Who is affected:** Every new user.
- **Why it matters to them:** It took me about 3 minutes 40 seconds from clicking Google to seeing the product.
- **Why it matters to respond.io:** Each extra step is a chance to leave, though the answers probably help sales and could be used to tailor setup.

| Sign-up | Questions, page 2 | Questions, page 3 |
| --- | --- | --- |
| ![Sign-up page with Continue with Google](docs/evidence/3a-sign-up.jpg) | ![Two required questions about customers](docs/evidence/3b-questions-step-2.jpg) | ![Role, phone number and referral questions](docs/evidence/3c-questions-step-3.jpg) |

### Ranking

1. **Connecting WhatsApp (Issue 1):** it is where I would have quit, it risks real data loss, and it blocks everything after it.
2. **No early proof of value (Issue 2):** it affects more people and makes every other delay feel worse, but a determined user can still get through.
3. **Long sign-up (Issue 3):** it annoyed me but didn't stop me. By the last page I had accepted it.

### The issue to fix

**Issue 1.** It has the strongest evidence, and it sits on the step the checklist puts first. It is also a guidance problem that design can fix: WhatsApp's rules stay the same, but the page can ask what the user has today, explain what will happen, and offer a route that doesn't involve deleting anything.

Issue 2 is the close second. The fix can borrow from it by offering a sample conversation to people who aren't ready to connect.

### How to measure it

**Funnel**, in PostHog or Pendo, counted per workspace:

| Step | Event | Properties |
| --- | --- | --- |
| 1 | `onboarding_checklist_viewed` | `team_size`, `role`, `device_type` |
| 2 | `channel_connect_started` | `channel` |
| 3 | `whatsapp_number_type_selected` | `number_type`: `new`, `personal`, `business_app`, `none` |
| 4 | `whatsapp_guidance_viewed` | `number_type`, `recommended_route` |
| 5 | `whatsapp_route_chosen` | `route`: `new_number`, `business_app`, `other_channel`, `sample` |
| 6 | `channel_connected` | `channel`, `route`, `minutes_since_signup` |
| 7 | `first_customer_reply_sent` | `channel`, `minutes_since_signup` |

- **Main number:** the share of workspaces that start connecting WhatsApp and connect **any** real channel in their first session. A sample conversation or a test number does not count.
- **Where I expect the change:** among people who choose `personal`, between steps 3 and 6.
- **Supporting numbers:** median minutes from sign-up to `channel_connected`, and the share of workspaces that open the WhatsApp page and never return within 7 days.
- **Guardrails:** support requests about lost WhatsApp chats, and `first_customer_reply_sent` within 7 days. If people try the sample and never connect, the fix has only moved the problem.
- **What tells me it worked:** an A/B test where the main number rises by at least 20% relative to the current flow (for example, from 30% to 36%), the result is statistically significant and no guardrail gets worse. I don't know respond.io's real baseline, so 20% is a starting target to revisit once it's measured.

## Task 2: Build the improvement

_To be written._

## Task 3: Make it reusable

_To be written._

## Run it locally

```sh
npm install
npm run dev        # prototype
npm run storybook  # component library
npm run build      # both, into dist/
```

## Repo structure

| Folder | Contents |
| --- | --- |
| `tokens/` | Colour, type and spacing values |
| `components/` | Reusable components |
| `stories/` | Storybook entry for each component |
| `screens/improved-step/` | Task 2 prototype |
| `screens/second-screen/` | Task 3 screen built with an AI tool |
| `docs/` | Decision log, component instructions, prompt and evidence |

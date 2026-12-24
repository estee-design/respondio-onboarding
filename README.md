# Improving respond.io onboarding

- **Prototype:** https://respondio-onboarding-sandy.vercel.app
- **Storybook:** https://respondio-onboarding-sandy.vercel.app/storybook
- **Decision log:** [docs/decision-log.md](docs/decision-log.md)

## Task 1: Find the problem

**How this was tested.** I signed up for a trial on 24 December 2026 and recorded the whole run on desktop, thinking aloud, before exploring the product. I played an impatient owner of a small team who already sells through a personal WhatsApp number. Later I opened respond.io on my phone too. This is one person's run: it shows where a new user can get stuck, not how many do.

**What the run looked like**

| Moment | Time since opening sign-up |
| --- | --- |
| Opened the sign-up page | 0:00 |
| Reached the onboarding checklist | about 4 min |
| Opened the WhatsApp connection page | about 7 min |
| Reached the Inbox with a channel connected | about 33 min |

Times come from the recording timestamps and include short gaps between recordings, reading help articles and setting up a Meta account.

### Issue 1: Owners can't try the product until they finish setting it up

- **Where:** From the onboarding checklist to the Inbox.
- **What the user sees:** A checklist that starts with connecting a channel. I reached the Inbox about 33 minutes after opening sign-up. The first conversation there was an automatic message from WhatsApp Business: "Continue setting up your account".
- **What goes wrong:**
  - The question "will this help my daily work?" is only answered after the hardest setup step. There was no sample conversation to try.
  - The guide doesn't teach by doing. A five-step tour sat in the bottom-right corner and used pictures of a busy inbox, while mine said it was empty. I expected it to point at the buttons themselves.
  - **On a phone, the first message is to go elsewhere.** Opening app.respond.io shows "Limited features on mobile devices" and asks me to use a desktop browser. The message can be closed, but it offers nothing to do on the phone. The help centre goes further: without an account, "[you need to first create one on your desktop](https://respond.io/help/mobile-app/installing-respondio-mobile-app)".
  - The setup screens are full of text, although the Inbox itself is easy to understand at first glance.
- **In my words:** I expected about five steps and it felt like fifty. As a small business owner I would have given up by the fifth or tenth. I liked the Inbox a lot once I got there, and I would rather explore that than spend my effort on setup.
- **In my words, on the phone:** Without a computer at hand, I would probably wait until the next working day.
- **Who is affected:** Every new owner or manager who wants to judge the product before committing, especially people on a phone and those without WhatsApp Business and Meta accounts.
- **Why it matters to them:** They pay the full setup cost before knowing whether it is worth it.
- **Why it matters to respond.io:** The strongest part of the product is hidden behind the weakest part of the journey. The trial lasts 7 days, so time spent on setup is time not spent seeing value. Someone who has to wait for a computer may not come back, which would lower conversion. I have no data on how often that happens.

| "Successfully connected", with no mention of the test number | The tour shows a busy inbox over an empty one |
| --- | --- |
| ![Success page after connecting a virtual WhatsApp number](docs/evidence/2a-connected-with-test-number.jpg) | ![Empty Inbox with a tour card showing sample conversations](docs/evidence/2b-empty-inbox-tour.jpg) |

**On a phone, the sign-in page sends people to a computer**

<img src="docs/evidence/1c-phone-sent-to-desktop.jpg" alt="Sign-in page on a phone, covered by a message asking the user to switch to a desktop browser" width="280">

### Issue 2: Connecting WhatsApp tells owners to delete their account, and the check doesn't check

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

1. **No way to try the product before setup (Issue 1):** it affects every new owner, on a computer or a phone, and makes all the other delays feel worse.
2. **Connecting WhatsApp (Issue 2):** it is the exact point where I would have quit, and it risks real data loss, but it mainly stops people without business accounts.
3. **Long sign-up (Issue 3):** it annoyed me but didn't stop me. By the last page I had accepted it.

### The issue to fix

**Issue 1.** WhatsApp's business account rules are outside respond.io's control, so better wording alone can't make connecting quick. respond.io does control what happens **before** it. If owners can use the Inbox first, setup becomes something they choose to do, or hand to an assistant, because they already want the product.

I first ranked the WhatsApp step highest because it had the most dramatic moment. Looking back at the whole journey changed my mind: that step hurts so much because nothing before it had shown me a reason to continue.

### Two people, two time limits

| | Owner | Admin or assistant |
| --- | --- | --- |
| Goal | Decide whether respond.io is worth it | Finish the setup they were asked to do |
| If they get stuck | Leaves | Keeps trying |
| Starts with | Often a personal WhatsApp number | The business accounts already prepared |
| Time in my run | About 33 minutes to the Inbox | Not measured. My estimate is 10 to 15 minutes |
| Target | First practice reply in under 2 minutes | Real channel connected in 10 minutes or less of active work |

**Is 10 to 15 minutes good for the admin?** Yes, it is normal for this task, if the accounts are ready. SleekFlow, a direct competitor, says connecting the WhatsApp Business API takes [approximately 10–15 minutes](https://help.sleekflow.io/en_US/whatsapp/connecting-your-whatsapp-business-api-account?kb_language=en_US). Whautomate says [5 to 15 minutes](https://whautomate.com/whatsapp-embedded-signup) when the documents and phone number are ready. These are the companies' own claims, not independent tests.

Across software generally, Userpilot's 2025 benchmark of 547 companies puts the typical time from sign-up to first value at [about a day and a half](https://userpilot.com/blog/time-to-value). That counts elapsed time, including nights and breaks, so it is background only and does not show that 15 minutes of active work is fast.

The same 15 minutes is still too long for an owner who hasn't seen the product. That is why the two journeys are separated.

### How to measure it

**Funnel**, in PostHog or Pendo. Count people until the trial starts, then link them to their workspace.

| Step | Event | Properties |
| --- | --- | --- |
| 1 | `sandbox_opened` | `source`, `device_type` |
| 2 | `sandbox_task_completed` | `task`: `reply`, `stage`, `assign`; `seconds_since_open` |
| 3 | `sandbox_finished` | `seconds_since_open` |
| 4 | `trial_started` | `from_sandbox`: true or false |
| 5 | `setup_owner_chosen` | `owner`: `self`, `teammate` |
| 6 | `channel_connected` | `channel`, `is_test_number`, `hours_since_trial_start` |
| 7 | `first_customer_reply_sent` | `channel`, `hours_since_trial_start` |

- **Main number:** the share of new visitors who connect a real channel within 7 days. Sandbox chats and test numbers do not count.
- **Early signal:** the time until someone sends their first reply, practice or real. In my run a real Inbox took about 33 minutes. The target is under 2 minutes.
- **For phone visitors:** the same numbers split by `device_type`. The sandbox should let more phone visitors send a practice reply on the first visit, and more of them connect a real channel within 7 days.
- **For admins:** median active minutes from opening the WhatsApp page to `channel_connected`, for people who chose `teammate`. The target is 10 minutes or less.
- **Guardrails:** trial starts must not fall, and `first_customer_reply_sent` must not fall. If people enjoy the sandbox and never connect, the fix has only moved the problem.
- **What tells me it worked:** in an A/B test, half of new visitors start with the sandbox and half see today's flow. The main number rises by at least 20% relative to today's flow (for example, from 10% to 12%), the result is statistically significant and no guardrail gets worse. I don't know respond.io's real numbers, so both the 20% and the example are placeholders until the baseline is measured.

## Task 2: Build the improvement

**The idea:** let the owner use the Inbox first, in a sandbox that needs no account. If they like it, they start a trial and hand the technical setup to someone on their team.

### Before and after

| | Today | Improved |
| --- | --- | --- |
| First thing to do | Sign up, then connect a channel | Answer a practice customer |
| On a phone | Asked to use a desktop browser | The whole sandbox works in the phone's browser, with nothing to install |
| Needed before seeing the Inbox working | Account, email code, seven answers, a channel | Nothing |
| Effort to reach a first reply | About 33 minutes in my run | Three clicks, or type your own reply |
| Guidance | A tour in the corner, using pictures | Guides that point at the real controls, one at a time |
| Who does the setup | Whoever signed up | The owner chooses: themselves or a teammate |
| WhatsApp requirements | Found out along the way | Listed before starting |

### What to click

1. **Before:** the start screen offers one main action, "Open the sandbox".
2. **The improved step:** reply to Aisha, label her as a Hot Lead and assign the chat. The whole path takes five clicks on a computer and six taps on a phone, including opening the sandbox.
3. **After:** choose who connects WhatsApp. "Someone on my team" gives you a message to send them, with everything they need. On a phone it opens the share menu, so it can go straight into a chat.

### Main decisions and trade-offs

- **A sandbox, not a real test channel.** A shared WhatsApp number would still depend on Meta's business rules, and practice messages could reach real people. The trade-off is that replies are scripted, so every screen says these are practice chats.
- **Outside the live product and before sign-up.** Owners can judge the product without giving any details, and practice data never mixes with real customer data. The trade-off is that respond.io learns less about people who leave early.
- **Three tasks only: reply, label, assign.** These are the parts of the Inbox I found useful straight away. AI Agents and templates are left out to keep it short. In Chameleon's 2025 data, [three-step tours were completed 72% of the time, against 16% for seven steps or more](https://www.chameleon.io/blog/mastering-product-tours).
- **Built for the phone, not shrunk to fit.** On a phone the sandbox shows one view at a time (Chats, Chat, Details) with tabs in thumb reach, and guides sit above the control instead of covering the message. It runs in the browser because an app download would be one more step before seeing any value. The trade-off is one extra tap and a layout to maintain.
- **A next step for people without a computer.** They can try the sandbox now, then send the setup list to a teammate or to themselves. Real setup may still be easier on a computer, but the decision no longer has to wait for one.
- **Guides never block the screen.** People can ignore them and explore, and tasks can be done in any order.
- **Handing over setup is a main option.** The person who buys is often not the person who configures. The message also asks the teammate not to delete the current WhatsApp account, which addresses the worst moment in Issue 2.
- **Low motion and short copy.** The audience is impatient and working, so movement is limited to fades and each guide has one sentence of explanation.

### Limits of this prototype

- "Start free trial" goes straight to the screen after. Sign-up and payment are not redrawn.
- respond.io's homepage already offers an "interactive tour" with no sign-up. I scrolled past it in my run and have not compared it, so a real project should start by checking how many people use it.

### With more time

- Test it with five owners who sell through a personal WhatsApp number, some of them on their own phones.
- Fill the practice chats with examples from the owner's own industry.
- Carry the sandbox choices, such as lead stages, into the real workspace.
- Shorten sign-up (Issue 3) by asking only what changes the setup.

### Components

Button, ChecklistItem, CoachMark, OptionCard and Conversation, each with its states in Storybook. Every colour, size and font comes from `tokens/tokens.css`, and `npm run check:tokens` fails the build if a raw value is used.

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

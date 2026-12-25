# Improving Respond.io onboarding

- **Prototype:** https://respondio-onboarding-sandy.vercel.app
- **Storybook:** https://respondio-onboarding-sandy.vercel.app/storybook
- **Decision log:** [docs/decision-log.md](docs/decision-log.md)

## Task 1: Find the problem

**How this was tested.** I signed up for a trial on 24 December 2026 and recorded the whole run on desktop. I played an impatient owner of a small team who already sells through a personal WhatsApp number. Later I opened Respond.io on my phone too. This is one person’s run: it shows where a new user can get stuck, not how many do. I connected WhatsApp because it is the first option on the channel page, has a “Popular” tag, and is commonly used for sales and support in my community.

**These are free trial problems.** I judged every step as someone on a free trial who is still deciding. For a real, paid account, I would accept the same steps: the customer has already chosen Respond.io, and a business account, company details and a longer setup are reasonable. The steps themselves are not wrong. They come too early for someone who only wants to try the product.

**What the run looked like**

| Moment | Time since opening sign-up |
| --- | --- |
| Opened the sign-up page | 0:00 |
| Reached the onboarding checklist | about 4 min |
| Opened the WhatsApp connection page | about 7 min |
| Reached the Inbox with a channel connected | about 33 min |

Times come from the recording timestamps and include short gaps between recordings, reading help articles and setting up a Meta account.

### Issue 1: Can’t try the product until finish setting it up

- **Where:** From the onboarding checklist to the Inbox.
- **What the user sees:** A checklist that starts with connecting a channel. I reached the Inbox about 33 minutes after opening sign-up.
- **What goes wrong:**
  - The question “will this help my daily work?” is only answered after the hardest setup step. There was no sample conversation to try.
  - The guide doesn’t teach by doing. A five-step tour sat in the bottom-right corner. I expected it to point at the buttons themselves.
  - Mobile users are directed to a desktop web browser. This is reasonable for a web product, but it may result in the loss of some new users.
  - The setup screens are text-heavy, although the Inbox itself is easy to understand at first glance.
- **Who is affected:** New owners and managers who decide whether to buy, but may not be hands-on with setting up business software. It is harder still for those without WhatsApp Business and Meta accounts.
- **Why it matters to user:** They spend time and effort on setup before knowing whether the product is worth it.
- **Why it matters to Respond.io:** The strongest part of the product is hidden behind the weakest part of the journey. Someone who gives up during setup never sees it, and Respond.io may lose a paying customer.
- **Expectation:** I expected about five steps and it felt like fifty. As a small business owner I would have given up by the fifth or tenth. I liked the Inbox a lot once I got there, and I would rather explore that than spend my effort on setup.

| A text-heavy setup screen, with Meta terms a new user may not know |
| --- |
| ![WhatsApp setup screen with two lists of requirements and terms such as business portfolio and Meta Business Suite](docs/evidence/2c-text-heavy-setup.jpg) |

**Side note:** this screen links to a step-by-step video tutorial. As the decision-maker, usually the one who pays, I wouldn’t take the time to watch it. It is helpful for the admin who does the setup.

| The tour sits in the corner |
| --- |
| ![Empty Inbox with a tour card showing sample conversations](docs/evidence/2b-empty-inbox-tour.jpg) |

For reference, the message shown on a phone:

<img src="docs/evidence/1c-phone-sent-to-desktop.jpg" alt="Sign-in page on a phone, covered by a message asking the user to switch to a desktop browser" width="280">

### Issue 2: Users find out what they need too late

- **Where:** Onboarding checklist → Connect Channel → WhatsApp Business Platform (API) → “simple eligibility check”.
- **What the user sees:** The onboarding checklist only says “Connect Channel”. After clicking it, the user learns they need a phone number that isn’t on a personal WhatsApp account, Meta Business access, a website and company details.
- **What goes wrong:** Only accepting business accounts is reasonable. The problem is the timing.
  - The checklist doesn’t say what to prepare. If something is missing, the user has to stop halfway and go and get it.
  - Someone with a personal number is told to “delete that account first” in the middle of setup. That is a big decision to face without warning.
- **Who is affected:** User who start without their business accounts ready.
- **Why it matters to user:** They can’t prepare or judge how long setup will take. They may need to ask someone else for details and start again later.
- **Why it matters to Respond.io:** Connecting a channel is the first checklist task. Each stop to find something is a chance for the user not to come back.
- **What I experienced:** I chose the option for a number already on WhatsApp, because that is how I talk to customers today. The page then told me to delete that account before I could use the number. My first reaction was “why it need me to delete that account” and “i will really quit at this step”. I went back to look for another way, and pressed Back five times on this page in about 80 seconds.

| 1. The onboarding checklist doesn’t say what is needed | 2. The phone number rule appears after setup has started | 3. Meta access and company details come up at the next step |
| --- | --- | --- |
| ![Onboarding checklist step with a Connect Channel button and no list of requirements](docs/evidence/2d-checklist-connect-channel.jpg) | ![Eligibility check telling the user to delete their personal WhatsApp account first](docs/evidence/1a-delete-account-first.jpg) | ![Second eligibility step asking for Meta Business Suite access, a website and company details](docs/evidence/1b-valid-number-ticked.jpg) |

### Issue 3: Sign-up asks for a lot before showing anything

- **Where:** Between “Start Free Trial” from landing page and the onboarding checklist.
- **What the user sees:** They set up an account, enter an emailed code and answer seven required questions over three pages. This was my experience after sign up.
- **What goes wrong:** It is fair to ask for some details before a free trial. But if I opted to sign up with Google expecting it to be quick, and there were still several steps to go. I also wasn’t told why the questions were asked.
- **Who is affected:** Every new user.
- **Why it matters to them:** It took me about 3 minutes 40 seconds from clicking Google to seeing the product.
- **Why it matters to Respond.io:** Each extra step is a chance to leave, though the answers probably help sales and could be used to tailor setup.

| Sign-up | Questions, page 2 | Questions, page 3 |
| --- | --- | --- |
| ![Sign-up page with Continue with Google](docs/evidence/3a-sign-up.jpg) | ![Two required questions about customers](docs/evidence/3b-questions-step-2.jpg) | ![Role, phone number and referral questions](docs/evidence/3c-questions-step-3.jpg) |

### Ranking (from most to least impact)

1. **Issue 1: No way to try the product before setup.** It affects every new user (especially the decision maker) and makes all the other delays feel worse.
2. **Issue 2: Requirements shown too late.** It is the exact point where I would have quit, but it mainly slows down people who don’t have everything ready.
3. **Issue 3: Long sign-up.** It annoyed me but didn’t stop me.

### The issue to fix

**Issue 1.** WhatsApp’s business account rules are outside Respond.io’s control, so better UI or copywriting alone can’t make the experience better, but Respond.io does control what happens **before** it. If new user can try out the feature first, setup becomes something they choose to do, or hand to an assistant, because they already like the product.

I noticed there’s an interactive tour on the landing page. It is a 19-step walkthrough that mostly moves forward with “Next”, so it shows the product more than it lets people use it. Research supports hands-on experience: opinions formed by trying a product [predicted purchases better than opinions formed from advertising](https://www.researchgate.net/publication/258847090_Attitude-Behavior_Consistency_The_Impact_of_Product_Trial_Versus_Advertising), and at one software company, [using the free trial more often encouraged people to subscribe](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=3945909).

So the fix doesn’t remove the setup steps. It moves them to after the user has tried the product and decided to go ahead.

At first I ranked Issue 2 highest, because being told to delete my WhatsApp account was the moment I wanted to quit. But the real reason was that I hadn’t tried the product yet, so I didn’t know if it was worth the effort. If I had tried the Inbox first and liked it, I would have been happy to finish the setup. That is why Issue 1 comes first.

### Two target users, two time limits

| Role | Owner | Admin or assistant |
| --- | --- | --- |
| Goal | Decide whether Respond.io is worth it | Finish the setup they were asked to do |
| If they get stuck | Leaves | Keeps trying |
| Starts with | Often a personal WhatsApp number | The business accounts already prepared |
| Time in my run | About 33 minutes to the Inbox | Not measured. My estimate is 10 to 15 minutes |
| Target | First practice reply in under 5 minutes | Real channel connected within 10 minutes |

**Is 10 to 15 minutes good for the admin?** Yes, it is normal for this task, if the accounts are ready. SleekFlow, a direct competitor, says connecting the WhatsApp Business API takes [approximately 10–15 minutes](https://help.sleekflow.io/en_US/whatsapp/connecting-your-whatsapp-business-api-account?kb_language=en_US). Whautomate says [5 to 15 minutes](https://whautomate.com/whatsapp-embedded-signup) when the documents and phone number are ready. These times come from the companies themselves, so real setups may take longer.

The real problem here is the same 15 minutes still too long for an owner role new user who hasn’t seen the product. That is why the two journeys are separated.

### How to measure it

To record the onboarding journey before any changes, and again after the fix goes live. Comparing the two shows whether the fix made a difference.

**1. Funnel steps to track** (in PostHog or Pendo)

| Step | Event | When it is recorded | Extra details to save |
| --- | --- | --- | --- |
| 1 | `signup_started` | The user clicks “Start Free Trial” | `timestamp`, `device_type` |
| 2 | `signup_completed` | The user reaches the onboarding checklist | `timestamp`, `duration`, `role`, `team_size` |
| 3 | `connect_channel_clicked` | The user clicks “Connect Channel” on the checklist | `timestamp`, `duration` |
| 4 | `channel_connected` | The success page appears | `timestamp`, `duration`, `channel` |
| 5 | `first_reply_sent` | The user sends their first message to a customer | `timestamp`, `duration`, `channel` |
| 6 | `plan_purchased` | The user pays for a plan | `timestamp`, `duration`, `plan` |

The event names are based on assumption, `duration` is the time since the step before.

**2. Number I expect to change (To see if my fix idea worked)**

- **Before:** record today’s numbers first.
- **Test:** run an A/B test. Half of new visitors get the sandbox after sign-up I proposed, and half see today’s flow.
- **Number to track after:**
  - `first_reply_rate` = `first_reply_sent` ÷ `signup_completed` ; Time limit: 7 days between the two `timestamp`
  - `conversion_rate` = `plan_purchased` ÷ `signup_completed` ; Time limit: 14 days between the two `timestamp`
- **It worked if:**
  - `signup_completed`: same or higher, **and**
  - `first_reply_rate`: up by 20% or more (e.g. 10% → 12%), **and**
  - `conversion_rate`: up by 10% or more (e.g. 5% → 5.5%)
- The 20% and 10% are my own targets. They should be adjusted once the real starting numbers are known.

## Task 2: Build the improvement

**The idea:** after signing up, let the owner use the Inbox first, in a sandbox that needs no connected channel. If they like it, they connect a real channel or hand the technical setup to someone on their team.

### Before and after

|  | Today | Improved |
| --- | --- | --- |
| First thing to do | Sign up, then connect a channel | Sign up, then answer a practice customer |
| On a phone | Asked to use a desktop browser | The whole sandbox works in the phone’s browser, with nothing to install |
| Needed before seeing the Inbox working | Account, email code, seven answers, a channel | Account, email code, seven answers. No channel needed |
| Effort to reach a first reply | About 33 minutes in my run | Target: under 5 minutes |
| Guidance | A tour in the corner, using pictures | Guides that point at the real controls, one at a time |

### What to click

1. **Before:** after sign-up, a welcome pop-up opens over the onboarding checklist. Choose “Explore now” to go straight to the practice Inbox. The checklist also starts with this step.
2. **The improved step:** follow the four-step guide: reply to Aisha, assign the chat, check her contact details and mark her as a Hot Lead. It takes nine clicks or taps in total, including “Explore now”.
3. **After:** a pop-up invites you to connect a channel. The setup itself is not in this prototype, so “Connect channel” only shows a short message that says so.

### Main decisions and trade-offs

- **A sandbox, not a real test channel.** A shared WhatsApp number would still depend on Meta’s business rules, and practice messages could reach real people. The trade-off is that replies are scripted, so the chat is marked “Practice chat” and the first guide says no real person gets the reply.
- **After sign-up, before connecting a channel.** An account lets Respond.io know who is using the sandbox, which helps protect it from misuse, for example by competitors. Practice data stays separate from real customer data. The trade-off is that owners still go through the full sign-up (Issue 3) before they can try the Inbox.
- **Four tasks only: reply, assign, contact details, lifecycle stage.** These cover the daily work with a new customer message. Closing a chat, AI Agents and templates are left out to keep it short.
- **Built for the phone, not shrunk to fit.** On a phone the sandbox shows one view at a time. A back arrow in the chat opens the chat list, as chat apps do, and each guide sits next to the control it explains. It runs in the browser because an app download would be one more step before seeing any value. The trade-off is a second layout to maintain.
- **Only the fix for Issue 1.** Connecting a channel is not the main thing I chose to solve, so those pages are left out. The “Connect channel” buttons stay, to show where the next step would be. The trade-off is that the prototype doesn’t show the setup or how an owner hands it to a teammate.
- **Low motion and short copy.** The audience is impatient and working, so motion is small and only shows what just changed, and each guide has no more than three short sentences.

### Limits of this prototype

- Customer replies are scripted, so they don’t react to what the user types.
- It hasn’t been tested with other people yet.

### With more time

This prototype is a lite version of the idea. If with more time I would work on:

- **Practice chats that match the business.** Use the sign-up answers to show examples from the owner’s own industry.
- **Validate the sandbox idea.** Watch a few new users use it, see where they get stuck, and improve it from there.
- **Try more of the product.** Test more features myself, such as AI Agents and templates, to see which ones are worth adding to the sandbox.
- **Connect more channels.** Go through the setup for channels other than WhatsApp, to see what else could be improved in the onboarding flow.
- **A shorter sign-up (Issue 3).** Ask only what is needed to start, and the rest later.

### Components

There are five main components: Button, ChecklistItem, CoachMark, OptionCard and Conversation, each with its states in Storybook. Every colour, size and font comes from `tokens/tokens.css`, and `npm run check:tokens` fails the build if a raw value is used. Small supporting parts, such as the menu, text field and pop-up, also come from `components/`, so the screens don’t draw any controls of their own. The same check fails the build if they do.

## Task 3: Make it reusable

The full instructions are in [docs/components.md](docs/components.md). They cover what each component is for, its options and states, an example of each, and the general rules. A person or an AI coding tool should be able to build a new screen from that file alone.

This is my plan for sharing the components. The package isn’t published yet, so the steps below describe how it would work.

### Start using the components

1. Install one package that holds the components and the tokens together.
2. Load the tokens and base styles once, when the app starts.
3. Read `docs/components.md`, and look at each component in [Storybook](https://respondio-onboarding-sandy.vercel.app/storybook).
4. Build one small screen first. If you use an AI coding tool, give it `docs/components.md` before you ask for anything.

### Get updates

Every update has a version number and a short note on what changed. Teams update when they are ready.

| Type of change | Example | What a team does |
| --- | --- | --- |
| Fix | A colour is corrected | Update, nothing else |
| Addition | A component gets a new option | Update, and use it if needed |
| Breaking change | An option is renamed or removed | Follow the steps in the note, then update |

Before an option is removed, it keeps working for one more version, so nobody has to rush.

### Ask for a change or a new component

1. Check `docs/components.md` and Storybook first. An existing component may already do it.
2. Open a GitHub issue. Say what the user is trying to do, which component came closest, and what it couldn’t do. Add a screenshot if you have one.
3. The owner of the components chooses one of three answers: use an existing component, add an option to one, or build a new one. A new component is only built when at least two screens need it.
4. The change is added with its Storybook states and instructions, then shared as an update.

### Test: a second screen built with AI

To test the instructions, I had an AI tool (Claude Code) build a second onboarding screen. It started in a new session and was told to use only `docs/components.md`. The screen helps an admin connect WhatsApp after the owner has tried the sandbox.

- **What worked:** it used only the existing components and shared layout, with no new styles.
- **What I corrected (main points):**
  - My prompt said any number already on WhatsApp must have its account deleted. Only personal accounts need this, so the screen now treats Business app numbers separately.
  - The warning about deleting an account was too easy to miss. It is now normal text and starts with “Do not delete anything yet”.
  - Keyboard focus was lost while the button was loading. I fixed this in the shared Button, so every screen gets the fix.
- **What I added to the instructions:** rules for warnings, screens with several steps, and where keyboard focus goes. Later I restyled every component to match Respond.io, and this screen needed only small changes.
- **Second test:** after updating the instructions, I asked another new AI session to build a different screen, “Set up an AI Agent”. It used only our components and passed the type and token checks the first time. It also raised nine questions and showed two faults in our code. All are now fixed or listed as known gaps.

The exact prompt and every correction are in [docs/prompt.md](docs/prompt.md).

The second screen is shown only in [Storybook](https://respondio-onboarding-sandy.vercel.app/storybook/?path=/docs/second-screen-connect-whatsapp--docs), because the prototype focuses on Issue 1. The second test is in [docs/guide-test](docs/guide-test/README.md).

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
| `components/` | Five main components, plus small supporting parts |
| `stories/` | Storybook entry for each component |
| `screens/improved-step/` | Task 2 prototype |
| `screens/second-screen/` | Task 3 screen built with an AI tool |
| `docs/` | Decision log, component instructions, prompt and evidence |

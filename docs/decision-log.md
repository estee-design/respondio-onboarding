# Decision log

Each entry records what was decided, why, the evidence, and what is still uncertain.
**Strength** says how far to trust it: *Evidence* (a source or observation supports it directly), *Proxy* (related data, not the exact question) or *Judgement* (a reasoned choice).

## 1. Design for desktop first, then adapt to mobile

- **Date:** 2026-12-24
- **Strength:** Proxy
- **Decision:** Design the improved step for desktop first. It must still work at mobile sizes, which the brief requires.
- **Options considered:** desktop first; mobile first.
- **Why:** Setup is where a new workspace starts, and the available evidence places that work on desktop.
- **Evidence:**
  - Semrush estimates 97.1% to 100% desktop traffic to Respond.io in each of its top five countries, October 2026. [Source](https://it.semrush.com/website/respond.io/overview/)
  - In a study of 120 brands, desktop was 76.4% of sessions across the SaaS sites (72.3% on the typical SaaS site), January 2023 to June 2026. Tablets were excluded. [Source](https://www.siegemedia.com/research/mobile-vs-desktop-traffic-share)
  - The Respond.io mobile app has no access to channel or workspace settings, and the help page says setup is best done on the web app. [Source](https://respond.io/help/mobile-app/mobile-app-overview)
- **Extended by:** decision 16, which gives phones their own layout.
- **Still uncertain:** These figures count visits, not sign-ups. No public data on new users by device was found, so this is an assumption to check in product analytics.

## 2. Focus on an owner or manager, not an agent

- **Date:** 2026-12-24
- **Strength:** Evidence for the role; Judgement for the scenario
- **Decision:** The target user is an impatient owner or manager of a small team who already sells through WhatsApp or Instagram and asks, "Will this help my daily work?"
- **Options considered:** anyone who handles customers daily (the first idea); an owner or manager.
- **Why:** The person who sets up the workspace is the one who meets onboarding. Agents mostly join later to reply to customers.
- **Evidence:** Respond.io describes its onboarding checklist as being for Owners and Managers. [Source](https://roadmap.respond.io/changelog/revamped-onboarding-experience)
- **Still uncertain:** Team size, impatience and prior chat-app experience are scenario assumptions, not research findings. Respond.io's mobile page describes its users as mid-market B2C teams, which may be larger than the small team assumed here. [Source](https://respond.io/mobile-app.md)

## 3. Record the first run before exploring the product

- **Date:** 2026-12-24
- **Strength:** Judgement
- **Decision:** Record the first sign-up through to the Inbox, with spoken thoughts, before looking around the product.
- **Options considered:** explore first and record a clean run later; record the real first run.
- **Why:** Confusion can only be observed honestly once. A second run hides the hesitation Task 1 asks for.
- **Still uncertain:** One person's run shows where problems can happen, not how often they do.

## 4. Use React, Vite and Storybook, deployed as one site

- **Date:** 2026-12-24
- **Strength:** Judgement
- **Decision:** Build with React, TypeScript, Vite and Storybook. One Vercel project serves the prototype at `/` and Storybook at `/storybook`.
- **Options considered:** plain HTML and CSS; separate Vercel projects for the prototype and Storybook; one combined project.
- **Why:** Typed props give other teams and AI tools a clear contract for each component. One deployment keeps the prototype and Storybook on the same version.
- **Trade-off:** If either build fails, neither is updated.

## 5. Rank the WhatsApp connection step as the most important issue (draft)

- **Date:** 2026-12-24
- **Status:** Replaced by decision 8
- **Strength:** Evidence that the problem exists; Judgement on the ranking
- **Decision:** Fix the "simple eligibility check" for WhatsApp in Task 2.
- **Options considered:** the WhatsApp step; no proof of value before setup; the long sign-up.
- **Why:** It is the only point where the tester said they would quit, it risks losing chat history, and it blocks the first checklist task.
- **Evidence:**
  - Recorded run: the page says "delete that account first", in the middle of setup. (Corrected in decision 18.)
  - Recorded run: "Continue with this number" was clicked 5 seconds after the warning appeared, and Back was pressed five times on this page.
  - Respond.io's help centre confirms that deleting the account removes chats and that history can't be imported. [Source](https://respond.io/help/whatsapp/migrating-from-whatsapp-personal-or-whatsapp-business-app)
  - The help centre says Meta's free virtual number is for testing only, which the setup screen doesn't mention. [Source](https://respond.io/help/whatsapp/whatsapp-business-api-quick-start)
- **Still uncertain:** One run doesn't show how common this is. Owners using a personal number may also be smaller than Respond.io's core customer. Against that, sign-up offers "1-10" as a team size and the check has an option for personal WhatsApp numbers, so the product already expects them.

## 6. Count only real channel connections as success

- **Date:** 2026-12-24
- **Status:** Partly replaced by decision 12. Counting only real channels still stands.
- **Strength:** Judgement
- **Decision:** The main number is the share of workspaces that start connecting WhatsApp and connect any real channel in their first session.
- **Options considered:** completing the eligibility check; connecting WhatsApp only; connecting any real channel.
- **Why:** Completing the check proves nothing, because it currently passes everyone. Counting any channel means that guiding someone to a better first channel is a success.
- **Still uncertain:** The 20% target is a placeholder until the real baseline is known.

## 7. Keep personal details out of the evidence

- **Date:** 2026-12-24
- **Strength:** Judgement
- **Decision:** Use cropped screenshots instead of linking the recordings, because the repo will be public.
- **Why:** The recordings show account details.
- **Trade-off:** Reviewers see stills instead of the full run.

## 8. Fix "no way to try the product before setup" instead of the WhatsApp step

- **Date:** 2026-12-24
- **Replaces:** decision 5
- **Strength:** Evidence for the problem; Judgement on the ranking
- **Decision:** Rank the missing early proof of value first, and fix it in Task 2.
- **Options considered:** rewriting the WhatsApp check; letting owners try the Inbox first; shortening sign-up.
- **Why:** Business account rules belong to WhatsApp, so Respond.io can explain them but not remove them. It can control what an owner sees before facing them.
- **Evidence:**
  - Afterthoughts from the first run: five steps expected, about fifty felt; would give up by the fifth or tenth; liked the Inbox once inside.
  - Recording timestamps: about 33 minutes from opening sign-up to the Inbox.
  - The Inbox tour used pictures of sample chats while the real Inbox was empty.
- **Still uncertain:** One person's run. "Fifty steps" is how it felt, not a count.

## 9. Use a sandbox outside the live product, before sign-up

- **Date:** 2026-12-24
- **Strength:** Judgement
- **Decision:** Owners practise in a separate sandbox with sample customers. They sign up only if they like it.
- **Options considered:** give trial users a ready-connected virtual account; use Meta's free test number; a separate sandbox.
- **Why:** A real connection needs a business account, which is the barrier being removed. A sandbox needs nothing, and keeps practice messages away from real customers and data.
- **Evidence:** Meta's virtual number is for testing only and still requires the Meta set-up steps. [Source](https://respond.io/help/whatsapp/whatsapp-business-api-quick-start)
- **Trade-off:** Replies are scripted, so the sandbox must always say that it is practice.
- **Changed later:** The sandbox now comes after sign-up. See decision 20.
- **Still uncertain:** Respond.io's homepage has an interactive tour that needs no sign-up. See decision 19.

## 10. Let the owner hand setup to a teammate

- **Date:** 2026-12-24
- **Strength:** Judgement
- **Decision:** After the sandbox, ask who will connect WhatsApp, and give the owner a ready-made message for a teammate.
- **Options considered:** owner does everything; setup is delegated by default; owner chooses.
- **Why:** The owner decides whether to buy, and an assistant can handle account details. Listing the requirements first avoids surprises halfway through.
- **Evidence:** The requirements come from Respond.io's help centre. [Source](https://respond.io/help/whatsapp/whatsapp-business-api-quick-start)

## 11. Point guides at the real controls

- **Date:** 2026-12-24
- **Strength:** Evidence for the problem; Judgement on the solution
- **Decision:** Show one guide at a time, attached to the control it explains.
- **Options considered:** a corner tour, as today; a video; attached guides.
- **Why:** In the first run the corner tour was read as separate from the screen. Doing the task teaches it, and the task itself moves the guide on.
- **Trade-off:** An attached guide covers part of the screen. It never blocks the control being explained.
- **Changed later:** While the guide is open, the rest of the page is dimmed and can't be used. People can skip the guide at any time. See decision 31.

## 12. Measure real connections within 7 days

- **Date:** 2026-12-24
- **Replaces:** the main number in decision 6
- **Strength:** Judgement
- **Decision:** The main number is the share of new visitors who connect a real channel within 7 days.
- **Why:** The owner may now hand setup to someone else, so "in the first session" would miss successful hand-overs. Seven days matches the trial.
- **Guardrail:** Trial starts must not fall now that people can try the product without one.

## 13. Keep the interface calm: low variety, low motion, medium density

- **Date:** 2026-12-24
- **Strength:** Judgement
- **Decision:** On a scale of 1 to 10, layout variety is 2, motion 3 and density 4.
- **Why:** This is a work tool for someone in a hurry on a laptop. A familiar three-column inbox is quick to understand, and fades don't slow anyone down. Most work tools are denser, but the first run found the setup screens too heavy with text.
- **Changed later:** Motion now goes beyond fades. See decision 32.

## 14. Design for two people: the owner decides, the admin sets up

- **Date:** 2026-12-24
- **Extends:** decisions 2 and 10
- **Strength:** Judgement on the split; Proxy for the time target
- **Decision:** Keep the owner as the main user. Treat the admin or assistant as a second user with a different goal, and aim for 10 minutes or less of active work to connect a real channel.
- **Options considered:** one journey for everyone; separate journeys for owner and admin.
- **Why:** An owner who is still deciding leaves when stuck. An admin who was asked to do the setup, with accounts ready, keeps going. The same 15 minutes is acceptable to one and not to the other.
- **Evidence:**
  - SleekFlow, a direct competitor, states approximately 10–15 minutes to connect the WhatsApp Business API. [Source](https://help.sleekflow.io/en_US/whatsapp/connecting-your-whatsapp-business-api-account?kb_language=en_US)
  - Whautomate states 5 to 15 minutes when documents and the phone number are ready. [Source](https://whautomate.com/whatsapp-embedded-signup)
  - Userpilot's 2025 benchmark of 547 companies gives about 1 day 12 hours from sign-up to first value. [Source](https://userpilot.com/blog/time-to-value)
- **Still uncertain:** The admin's 10 to 15 minutes is an estimate, not a recorded run. The competitor figures are their own claims. The Userpilot figure counts elapsed time, and its pages disagree on whether it is an average or a median.

## 15. Keep the sandbox to three tasks

- **Date:** 2026-12-24
- **Strength:** Proxy
- **Decision:** Reply, label, assign. Nothing else is guided.
- **Options considered:** the current five-step tour; three tasks; a longer path that includes AI Agents and templates.
- **Why:** These were the most useful parts of the Inbox in the first run, and shorter guides are finished more often.
- **Evidence:** Chameleon's 2025 data shows 72% completion for three-step tours, 74% for four steps and 16% for seven or more. [Source](https://www.chameleon.io/blog/mastering-product-tours)
- **Still uncertain:** Chameleon sells tour software, and its data covers tours in general, not sandboxes.
- **Changed later:** The guide grew to five steps (decision 31), and now has four (decision 34).

## 16. Make the sandbox work fully on a phone, in the browser

- **Date:** 2026-12-24
- **Extends:** decisions 1 and 9
- **Strength:** Evidence for the problem; Judgement for the solution
- **Decision:** Give the sandbox its own phone layout: one view at a time, tabs at the bottom, larger touch targets, and the share menu for handing over setup.
- **Options considered:** keep the stacked desktop layout; a phone layout in the browser; a sandbox inside the native app.
- **Why:** Today a phone visitor is told to use a computer. Someone without one nearby waits, perhaps until the next working day. Trying the product is light enough for a phone even if setup is not. The browser was chosen over the app because a download adds a step before any value.
- **Evidence:**
  - Phone screenshot, 2026-12-24: "Limited features on mobile devices", asking the user to switch to a desktop browser. [Screenshot](evidence/1c-phone-sent-to-desktop.jpg)
  - The help centre says people without an account must create one on desktop first. [Source](https://respond.io/help/mobile-app/installing-respondio-mobile-app)
  - The mobile app has the Inbox but no channel or workspace settings. [Source](https://respond.io/help/mobile-app/mobile-app-overview)
- **What testing the first version showed:** it fitted a phone but was about 2.5 screens tall, and the guide covered the customer's message.
- **Still uncertain:** How many new visitors arrive by phone. Decision 1 suggests a small share, but the message itself may be one reason it is small. The effect on conversion is not measured.

## 17. Measure steps that already exist

- **Date:** 2026-12-24
- **Updates:** decision 12
- **Strength:** Judgement
- **Decision:** The main funnel uses five steps already in Respond.io: sign-up started, sign-up completed, Connect Channel clicked, channel connected, first reply sent. Each saves a timestamp and the duration since the step before. The main number is the share of new sign-ups who connect a channel within 7 days. Sandbox events are extras.
- **Options considered:** start the funnel in the sandbox; use steps that exist today.
- **Why:** The sandbox is only one proposed fix. Existing steps can be recorded before and after any change.
- **Considered and left out:** marking Meta's free virtual numbers (`is_virtual_number`). They are for testing only, so a trial user who connects one still counts as connected. It was left out to keep the plan simple, because business account rules are Meta's to decide, not Respond.io's. `first_reply_sent` partly shows who is really using the product. [Source](https://respond.io/help/whatsapp/whatsapp-business-api-quick-start)
- **Still uncertain:** Event names are examples, because Respond.io's own tracking can't be seen. The 20% target is a judgement until the real starting number is known.

## 18. Treat the issues as free trial problems, and redefine Issue 2

- **Date:** 2026-12-24
- **Replaces:** the Issue 2 description in decision 5
- **Strength:** Judgement
- **Decision:** Judge every step as someone still deciding on a free trial. Issue 2 is now "Users find out what they need too late".
- **Why:** For a paid account, business details and a longer setup are reasonable. The steps aren't wrong, but they come too early. Accepting only business accounts is also fair, so the problem is the timing.
- **Correction:** An earlier version said the eligibility check passed a number that was still in use. That was wrong. A virtual number had already been set up on Meta's page outside the recording, so the green "Valid phone number" was correct.
- **Also changed:** An empty Inbox on a new account is expected, so it is no longer an issue. Being web-first is reasonable, so the phone message is a side note.

## 19. Offer a sandbox as well as the homepage tour

- **Date:** 2026-12-24
- **Updates:** the open question in decision 9
- **Strength:** Proxy
- **Decision:** Keep the sandbox, although the homepage has an interactive tour with no sign-up.
- **Why:** The tour has 19 steps, starts with connecting channels and mostly moves on with "Next". The sandbox asks people to do three tasks themselves.
- **Evidence:**
  - Opinions formed by trying a product predicted purchases better than opinions formed from advertising. The study is from 1983, with 79 students and a snack product. [Source](https://www.researchgate.net/publication/258847090_Attitude-Behavior_Consistency_The_Impact_of_Product_Trial_Versus_Advertising)
  - At one software company, using the free trial more often encouraged people to subscribe, but exploring a wider variety of software lowered it. [Source](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=3945909)
- **Evidence against:** In one vendor report, interactive demos did better than sandboxes at turning visitors into leads. Sandboxes were only 3.5% of its sample. [Source](https://www.hockeystack.com/lab-blog-posts/the-impact-of-product-experiences-on-the-buyer-journey)
- **Still uncertain:** Nothing here proves that a sandbox beats a tour. Only the first 12 of the 19 steps were viewed.
- **Changed later:** The sandbox moved to after sign-up (decision 20), so the two now do different jobs. The tour helps a visitor decide to sign up, and the sandbox helps a new user decide to continue with setup. A direct comparison is no longer needed.

## 20. Open the sandbox after sign-up, not before

- **Date:** 2026-12-24
- **Replaces:** the "before sign-up" part of decision 9
- **Strength:** Judgement
- **Decision:** People create an account first, then try the sandbox. Only connecting a channel is left until later.
- **Options considered:** a sandbox open to anyone; a sandbox after sign-up.
- **Why:** An account lets Respond.io know who is using the sandbox, which helps protect it from misuse, for example by competitors. Asking for some details before a free trial is also fair.
- **Evidence:** In the first run, sign-up took about 4 of the 33 minutes. Most of the wait came after it, so the main delay is still removed.
- **New owner target:** First practice reply within about 5 minutes, including sign-up. That allows about 4 minutes for sign-up as recorded and 1 minute for three clicks. This is a judgement, not a tested time.
- **Trade-off:** Owners still go through the full sign-up (Issue 3) before they can try the Inbox. Shortening it is listed under "With more time".
- **Also changed:** On a phone, today's "use a desktop" message would need to move to after the sandbox.

## 21. Measure first replies and paid plans, not only connections

- **Date:** 2026-12-24
- **Replaces:** the main number in decisions 12 and 17
- **Strength:** Judgement
- **Decision:** The fix worked if all three are true:
  - `signup_completed` stays the same or rises.
  - `first_reply_rate` (`first_reply_sent` ÷ `signup_completed`, within 7 days) rises by 20% or more.
  - `conversion_rate` (`plan_purchased` ÷ `signup_completed`, within 14 days) rises by 10% or more.
- **Options considered:** channel connection rate; first reply rate; tracking owners only.
- **Why:** A first reply shows someone really using the product, while a connected channel is only setup. Paid plans show the value to Respond.io. The conversion target is lower because paying also depends on price and budget.
- **Considered and left out:** sandbox events, a separate admin time target and counting only owners. They made the plan harder to follow and the three numbers answer the main question.
- **Still uncertain:** Both targets and the 14 days are judgements until the real starting numbers are known.

## 22. Build the admin's WhatsApp connection as the second screen

- **Date:** 2026-12-24
- **Strength:** Judgement
- **Decision:** The Task 3 screen is where an admin connects WhatsApp, after the owner hands over the setup.
- **Options considered:** the WhatsApp connection step; another onboarding screen.
- **Why:** It continues the same journey and serves the second user from decision 14.
- **How it was tested:** A new AI coding session got only the prompt and `docs/components.md`. Its output was saved before any correction, so the changes can be compared.
- **Still uncertain:** The updated instructions have not been tried in a second new session.

## 23. Treat WhatsApp Business app numbers differently from personal ones

- **Date:** 2026-12-24
- **Strength:** Evidence
- **Decision:** Ask whether the number is not on WhatsApp, on the WhatsApp Business app, or on a personal account.
- **Why:** Only a personal number needs its account deleted first. A WhatsApp Business app number may be able to keep its app.
- **Evidence:** Respond.io's help centre describes this. [Source](https://respond.io/help/whatsapp/whatsapp-coexistence) The screenshot from the first run says the same (`docs/evidence/1a-delete-account-first.jpg`).
- **Correction:** Our prompt for the second screen, and the requirement list in Issue 2, had implied that any number on WhatsApp was a problem. Both were corrected.

## 24. Stay at five components, with no warning component yet

- **Date:** 2026-12-24
- **Strength:** Judgement
- **Decision:** Show warnings as normal-size text through a shared layout class.
- **Options considered:** a new warning component; small grey hint text; normal-size text.
- **Why:** The AI tool used small grey text, which was too weak for a warning about deleting an account. Only one screen needs a warning today, and a new component should serve at least two.
- **Still open:** Add a warning component if another screen needs one.
- **Changed later:** Small supporting parts, such as the menu and pop-up, were added under the five main components. See decision 52.

## 25. Fix shared faults in the component, not in the screen

- **Date:** 2026-12-24
- **Strength:** Evidence
- **Decision:** `Button` now keeps keyboard focus while it is loading.
- **Why:** The second screen showed that focus was lost during the wait. Fixing `Button` helps every screen that uses it.

## 26. Give the phone chat more height

- **Date:** 2026-12-24
- **Strength:** Evidence
- **Decision:** The chat is taller on phones that have room for it.
- **Why:** The first guide cut off the customer's message, so people could not read what they were replying to.

## 27. One component library, not two

- **Date:** 2026-12-24
- **Strength:** Judgement
- **Decision:** Keep Storybook as the only component library, and improve it.
- **Options considered:** a separate gallery; Storybook only.
- **Why:** A separate gallery was built and removed the same day because it repeated Storybook. One place is easier for other teams to find and for us to keep up to date.
- **What moved into Storybook:** grouped components, when to use each one, named states, and colours, type and spacing read from `tokens/tokens.css`.

## 28. Match Respond.io's real look

- **Date:** 2026-12-24
- **Strength:** Evidence for the values; Judgement on the differences
- **Decision:** The five components use colours, sizes and spacing measured on Respond.io's own Workflows page.
- **Why:** The improved step should look like it belongs in the real product.
- **How:** The measured values sit in `tokens/respondio.css`, and the names in `tokens/tokens.css` point to them. A change to Respond.io's look is made in one place, and component names stay the same.
- **Where it differs, and why:**
  - Links, quiet buttons and the tick use darker shades, because the originals are too light for small text and icons.
  - Buttons are 44px high on touch screens instead of 32px, so they are easy to tap.
  - The guide has no picture. It was first 272px wide, and is now 400px like the original.
  - Loading buttons keep their colour, so the label stays readable.
- **Known exception:** White text on Respond.io's button blue has a contrast of 4.45:1, just under the 4.5:1 accessibility guideline. It was kept to match the product.

## 29. Start the prototype from Respond.io's real welcome pop-up

- **Date:** 2026-12-24
- **Strength:** Evidence for the current screens; Judgement on the changes
- **Decision:** The prototype opens on Respond.io's own welcome pop-up, over its onboarding guide. It replaces the separate start screen.
- **Why:** It shows the fix in its real place, so only the proposed changes stand out.
- **Evidence:** Screenshots of the real product, taken during the trial.
- **What changes in the flow:**
  - The pop-up has a new main action, "Open the sandbox", beside "Explore now". An impatient owner can try the product from the first screen.
  - The guide keeps Respond.io's own steps and adds "Answer a practice customer" before "Connect Channels". After practice it is ticked, and connecting a channel becomes the main action.
  - Opening the Inbox without a channel shows practice chats instead of pop-ups asking to connect one.
- **Changed later:** Lifecycle stage and assignee were first placed in a side panel. They are now in the chat header. See decision 30.
- **Also:** The founder video is a placeholder, so a real person's image is not reused.

## 30. Follow the real product closely, and show only what works

- **Date:** 2026-12-24
- **Updates:** decisions 28 and 29
- **Strength:** Evidence for the layouts; Judgement on what to leave out
- **Decision:** The welcome pop-up, guide, Inbox and WhatsApp screens follow the layouts in the recordings and screenshots.
- **Why:** Reviewers can judge the added step, not a different design.
- **What was decided:**
  - The practice customer is the one added step, and it comes first in the guide. The Channel Catalog screen is skipped to save a step.
  - Lifecycle stage and assignee sit in the chat header, as in the real Inbox.
  - The menu shows only the two areas that work, Onboarding guide and Inbox. There is no trial bar or video caption. This leaves fewer dead ends and less noise.
  - Guide cards use a soft shadow instead of an outline, with a progress bar, tick marks and rows that open and close. The card shadow is our own value, not one measured on Respond.io.
- **Components:** Still five. Two small helpers draw icons.
- **Not tested:** A real phone and a real screen reader.

## 31. Guide people through five steps, with the rest of the page dimmed

- **Date:** 2026-12-25
- **Replaces:** the three tasks in decision 15, and the part of decision 11 that kept the whole page usable
- **Strength:** Judgement
- **Decision:** The practice Inbox opens with a five-step guide: reply, assign, contact details, lifecycle stage and close. Each step points at a working button.
- **Why:** It follows the same five steps as Respond.io's own Inbox tour, with wording for the practice chat. Dimming the rest of the page keeps attention on one thing.
- **How it works:**
  - The guide has Back, Next and Skip. "Show guide" brings it back after Skip.
  - "Next" moves on without marking a task as done. The practice step is ticked only after real practice.
  - The step count sits in the guide's button, as in the real tour, so the row of steps in the top bar was removed.
  - The other two chats are grey placeholders, so only one chat asks for attention.
- **Trade-off:** Two more steps than before, and people must finish or skip the guide before exploring.
- **Still uncertain:** The completion figures in decision 15 cover three, four and seven or more steps. They don't tell us how five steps would do.
- **Changed later:** The "close" step was removed, so the guide has four steps. See decision 34.

## 32. Use small motions to show what changed

- **Date:** 2026-12-25
- **Updates:** decision 13
- **Strength:** Judgement
- **Decision:** Add seven small motions of 80 to 500ms, plus typing dots.
- **Options considered:** fades only; small motions with a purpose.
- **Why:** Each one shows what just changed on the screen.
- **Accessibility:** Motion is off for people who ask their device for less.
- **Still uncertain:** The timings are our own, not measured on Respond.io.

## 33. Keep only what the guide needs in the practice Inbox

- **Date:** 2026-12-25
- **Updates:** decision 30
- **Strength:** Judgement
- **Decision:** Show only what the guide points at, or what changes when people do a task.
- **Why:** Fewer things compete with the five actions.
- **What changed:**
  - Removed: empty Inbox groups, extra header icons, "Add comment" and "Summarize".
  - Shown as grey placeholders: Collaborations, Incoming Calls, Create AI Agent and the icons on the right.
  - The top bar has one message, "Connect your channel now", with a button to do it.
  - "Skip" and "Back" in the guide are quieter, so "Next" stands out.
  - The guide page has a solid green tick. The Resources list is gone, and with it the only Help Center link.
- **Trade-off:** It looks less like the full product. Only the line under the customer's name and the first guide now say that this is practice.

## 34. Remove "Close" from the sandbox and the guide

- **Date:** 2026-12-25
- **Updates:** decision 31
- **Strength:** Judgement
- **Decision:** The sandbox has no Close button. The guide has four steps: reply, assign, contact details and lifecycle stage.
- **Why:** Closing a chat is not a core function to show in the sandbox. A new owner first wants to see how to answer and organise customers.
- **Evidence:** In the Chameleon data in decision 15, four-step tours had a 74% completion rate. This is general data about product tours, not a test of this guide.
- **Trade-off:** The guide no longer matches all five steps of Respond.io's own tour.

## 35. After the guide, invite people to connect a channel

- **Date:** 2026-12-25
- **Strength:** Judgement
- **Decision:** When people finish the guide, a pop-up invites them to connect a channel to unlock more, such as calls and AI Agents.
- **Why:** At this point they have just seen the product work, so the next step has a clear reason.
- **How it works:**
  - It uses the style of Respond.io's own tour.
  - It opens once per visit, after the last task or "Got it!". It does not open after Skip, so people who chose to leave the guide are not interrupted.
  - "Connect channel" is always the main button in the top bar, so people can also go there at any time.
  - "Try again" was removed. People can practise again from the guide page.

## 36. Keep people's progress when they move between screens

- **Date:** 2026-12-25
- **Strength:** Evidence
- **Decision:** Keep practice progress when people leave the Inbox, and return them to where they came from.
- **Why:** A check of the full flow found that practice started over after leaving the Inbox, although the checklist said it was done.
- **What changed:**
  - Practice progress and the choice to skip the guide are remembered. "Practise again" still starts from the beginning.
  - A channel counts as connected as soon as the connection works, not only after opening the Inbox.
  - "Back" in the setup returns to the checklist or the sandbox, depending on where people came from.

## 37. Add "Connect channel" to the Inbox side column

- **Date:** 2026-12-25
- **Strength:** Judgement
- **Decision:** A second "Connect channel" button sits at the bottom of the Inbox side column. The main one stays in the top bar.
- **Why:** People can go to the real setup from where they are looking, at any time during practice.
- **Trade-off:** The side column is hidden on screens 1280px wide or less, so the top bar button has to stay. On wider screens the same action appears twice, so the one in the side column is less prominent.

## 38. Make the phone version easier to move around

- **Date:** 2026-12-25
- **Updates:** decision 16
- **Strength:** Judgement
- **Decision:** On phones, remove the "Chats" and "Chat" bar at the bottom. A back arrow in the chat opens the chat list instead.
- **Why:** The phone version was hard to navigate when I reviewed it. Chat apps already use a back arrow, so owners who sell through chat know it.
- **Options considered:** a new bottom menu; a back arrow. The bar had just been removed to keep the screen simple, so a new menu would undo that.
- **What else changed:**
  - The Inbox top bar takes one row on most phones. Its title repeated the "Connect channel" button, so only screen readers read it until a channel is connected.
  - The checklist has an "Inbox" button on phones, because phones have no side menu. (Changed later: a menu button replaced it. See decision 45.)
  - `Conversation` has one new option, `onBack`. The set stays at five components.

## 39. Make "Explore now" open the practice Inbox

- **Date:** 2026-12-25
- **Updates:** decision 29
- **Strength:** Judgement
- **Decision:** In the welcome pop-up, "Explore now" is the main button and opens the practice Inbox straight away. The second button, "Onboarding checklist", opens the checklist.
- **Why:** The main action takes people to the product first, and setup becomes the second choice. This matches the idea in Issue 1: try it before setting it up.
- **What stays:** The checklist still starts with the practice step, so both ways lead to the practice Inbox. The change applies to all screen sizes.

## 40. Don't use the word "sandbox" in the prototype

- **Date:** 2026-12-25
- **Updates:** decision 39
- **Strength:** Judgement
- **Decision:** The prototype never says "sandbox". The button is "Explore now", in the welcome pop-up and on the checklist.
- **Why:** "Sandbox" is a technical word. A small business owner may not know what it means.
- **Where "Explore now" doesn't fit:** The prototype says "Back to the Inbox" or "the practice Inbox".
- **In the documents:** The README and this log still use "sandbox" as the name of the idea.

## 41. Keep the Inbox top bar quiet with icon buttons

- **Date:** 2026-12-25
- **Strength:** Judgement
- **Decision:** With a mouse, "Show guide" and "Onboarding checklist" show only an icon. They open to the full button on hover or keyboard focus.
- **Why:** It keeps the bar quiet, so "Connect channel" stands out. That button never moves.
- **Touch screens:** Larger touch screens keep the names, because they can't hover. Phones show icons only. See decision 46.
- **Trade-off:** People using a mouse have to hover to read the names.
- **Still uncertain:** The timings (200ms to open, 120ms to close) are our own.
- **Changed later:** The buttons no longer open on hover. "Onboarding checklist" was removed from the bar, and "Show guide" always shows its name, except on phones. See decision 50.

## 42. Test the component guide a second time

- **Date:** 2026-12-25
- **Strength:** Evidence
- **Decision:** Ask another new AI session to build a different screen, "Set up an AI Agent", from `docs/components.md` alone.
- **Why:** The guide changed after the first test, and those changes had not been tested.
- **What worked:** It used only our components. The type check and the token check passed the first time.
- **What it found:**
  - Two faults in our own code: keyboard focus was lost after Send, and pages outside the WhatsApp setup had no space around them. Both are fixed.
  - Nine questions, one of which the guide already answered. The guide now covers the others, except the text field.
- **Still uncertain:** There is no text field component yet. The guide has not been tested again since these changes.
- **Note:** This screen is evidence only. It is not part of the prototype.

## 43. Go straight from "Connect channel" to the setup steps

- **Date:** 2026-12-25
- **Strength:** Judgement
- **Decision:** Remove the "Who will connect WhatsApp?" page. Every "Connect channel" button opens the Connect WhatsApp steps.
- **Trade-off:** The ready-made message for handing the setup to a teammate is gone. "Copy message" in step 2 remains, to ask someone for missing details.
- **What else changed:**
  - The left menu has a "Connect channel" button until a channel is connected. Phones have no left menu and keep their other buttons.
  - "Back" in the setup returns to the checklist or the Inbox.
  - The welcome pop-up now says "New here? Try out our all-in-one Inbox", and its play button is smaller.
- **Changed later:** The setup steps are out of the prototype too. See decision 44.
- **Changed later:** "Connect channel" was removed from the left menu. See decision 50.

## 44. The prototype only covers the fix for Issue 1

- **Date:** 2026-12-25
- **Updates:** decisions 22, 35 and 43
- **Strength:** Judgement
- **Decision:** Take the pages for connecting a channel out of the prototype.
- **Why:** Connecting a channel is not the main thing I chose to solve in Task 2. The chosen fix is Issue 1: letting people try the product before setup.
- **What stays:** The "Connect channel" buttons, including the main ones. Pressing one shows a short message that it is not in this prototype. The next step is visible without pretending to work.
- **The second screen for Task 3:** The Connect WhatsApp screen is now only in Storybook, under "Second screen".
- **Trade-off:** The prototype no longer shows how an owner hands the setup to a teammate, or helps with Issue 2.

## 45. Make the checklist closer to the real one

- **Date:** 2026-12-25
- **Updates:** decisions 30 and 38
- **Strength:** Evidence for the steps; Judgement on the rest
- **Decision:** The checklist has five steps: the practice step, Connect Channels, Lifecycle, AI Agents and Invite teammates.
- **Why:** The last three follow Respond.io's own checklist, so the practice step stands out as the part that was added. Their pictures are redrawn with made-up chats.
- **Other changes:**
  - The checklist always keeps room for the scrollbar, so the page doesn't jump when a step opens.
  - Phones get a menu button at the top right, with the same areas as the side menu. The "Inbox" button beside the checklist title looked out of place, so it was removed.

## 46. On phones, show the title and use icon buttons in the top bar

- **Date:** 2026-12-25
- **Updates:** decisions 38 and 41
- **Strength:** Judgement
- **Decision:** On phones, the Inbox top bar shows its title, "Connect your channel now". Its buttons are icons only.
- **Why:** The title tells people what to do next. There isn't room on a phone for both the title and the button names.
- **Trade-off:** Phones can't hover, so people don't see the button names. Screen readers still read them.
- **Changed later:** The title is now "Connect your channel now to unlock more features". See decision 50.
- **Changed later:** The icon buttons were replaced: pressing the bar itself is now "Connect channel". See decision 51.

## 47. Draw the access level list to match Respond.io

- **Date:** 2026-12-25
- **Strength:** Evidence
- **Decision:** The Access Level list in "Invite teammates" follows a screenshot of the real product. It is drawn for this screen, and it works with the keyboard.
- **Why:** The browser's own list can't be styled to match.
- **Trade-off:** It is one more part to maintain. It belongs to this screen only and is not one of the five components.

## 48. Make the blue focus ring less prominent

- **Date:** 2026-12-25
- **Strength:** Judgement
- **Decision:** The active blue ring is thinner everywhere: 1px instead of 2px. Fields show only a blue border, and the guide's highlight is thinner too.
- **Why:** The thick ring drew too much attention.
- **Accessibility:** The ring stays full blue, so people using a keyboard can still find it.
- **Trade-off:** A thinner ring is harder to see than a thick one.

## 49. In "Invite teammates", always show the next step

- **Date:** 2026-12-25
- **Strength:** Judgement, with a known design principle
- **Decision:** The "Invite" button turns on once an email is typed and an access level is chosen. The email is checked only when people press "Invite".
- **If the email is not valid:** The box turns red, and a message under it shows what a full address looks like. People can keep typing in the same box.
- **Why:** People should always know what to do next, and not get stuck in the middle. In Respond.io's own form, the box turns red on the first click and stays red until the email format is right.
- **Principle:** The closest match is "Help users recognize, diagnose, and recover from errors", number 9 in [Nielsen's usability heuristics](https://www.nngroup.com/articles/ten-usability-heuristics/).
- **Trade-off:** People only find out about a wrong email after pressing "Invite".
- **Also changed:** "Select access level" is only the empty text of the field, not one of the choices.

## 50. Simplify the practice Inbox after a review

- **Date:** 2026-12-25
- **Updates:** decisions 41, 43, 45 and 46
- **Strength:** Judgement
- **Decision:** Remove what repeats or does nothing, and make the rest clearer.
- **What changed, with our reasons:**
  - The top bar says "Connect your channel now to unlock more features". It now gives people a reason to connect.
  - The "Onboarding checklist" button is gone from the top bar. The side menu and the phone menu still lead there.
  - "Show guide" always shows its name, except on phones. People don't have to hover to find out what it does.
  - "Connect channel" is gone from the side menu and the phone menu. It stays in the top bar and under the folders.
  - The "Open, Newest" and "Unreplied" row is gone, because it did nothing here.
  - Contact details close with an icon at the top instead of a button at the bottom.
  - Menus have a softer shadow. The value is our own, not Respond.io's.
  - The short message sits just below the top bar, so it no longer covers it.
- **Trade-off:** The short message covers part of the chat header for about 5 seconds.

## 51. On phones, make the whole top bar the "Connect channel" button

- **Date:** 2026-12-25
- **Updates:** decision 46
- **Strength:** Judgement
- **Decision:** On phones, the bar above the Inbox shows only its message and the menu button. Pressing the bar itself is "Connect channel".
- **Why (our reason):** The message and the action are in one place, with a large area to tap.
- **Also changed:** "Explore now" brings back a guide that was skipped, because the bar no longer has a "Show guide" button on phones.

## 52. Build every part of the screens from the component set

- **Date:** 2026-12-25
- **Updates:** decisions 24 and 27
- **Strength:** Evidence
- **Decision:** Nothing is hand-made in the screens any more. Everything comes from the components and tokens, and Storybook shows only what is used.
- **Why:** The brief expects every component in the prototype to come from the component set. Some parts, such as menus and pop-ups, were still drawn inside the screens.
- **What changed:**
  - The five main components stay. Smaller parts moved into `components/`, such as the menu, text field, pop-ups, top bar and progress bar. Storybook groups them as "Supporting parts".
  - Options that nothing used were removed.
  - The token check now also fails if a screen has a hand-made control.
- **Trade-off:** The brief asks for 3 to 5 components. There are five main ones, but the full set is now larger and takes more work to maintain.

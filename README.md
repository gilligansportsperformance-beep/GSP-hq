# GSP HQ

Gilligan Sports Performance's private coaching app for iPhone and Mac. It installs like a normal app, works fully offline, and keeps all data on your device.

## What's in it
- **Dashboard**: today's sessions, programmed workouts, upcoming evaluations, flags, recent testing, backup reminder.
- **Calendar**: month, week and list views. Sessions, evaluations, consults and other events, with weekly repeats, statuses and filters.
- **Athletes**: profiles with an overview, testing (sprint, jumps, RSI, force plate), a program calendar, VBT, sessions and notes.
- **Testing**: trend charts for every metric. Changes count as "meaningful" only when they exceed that test's typical error. DSI, EUR, RSI, RSI-mod, max velocity and relative force/power are calculated automatically.
- **Programming**: workouts on a calendar per athlete. Intensity can be a load, %1RM, a velocity zone, a target velocity or RPE, plus a velocity-loss cut-off. Workouts can be repeated weekly, duplicated, copied a week at a time, and completed with session-RPE.
- **Exercise library**: your own exercises, with cues, equipment, video link, VBT on/off and minimum velocity threshold. An optional starter set of 60 is included.
- **VBT**: set logging (rep-by-rep velocities give velocity loss automatically), load–velocity profiles, estimated 1RM, %1RM ↔ velocity tables, velocity zones and a velocity-loss calculator.
- **Insights**: rule-based suggestions, each linked to its peer-reviewed source (Settings → Methods & references).
- **Privacy**: optional passcode lock with auto-lock. Data never leaves the device.

### New in v1.1
- **Progress reports**: branded (logo, black & gold, your fonts) and customizable: sections, period, charts, coach's assessment and next focus. Drafts are generated from the data. Print / Save PDF or share as a file.
- **Force Plate AI**: an OVR Force metric guide, an athlete analyzer (output vs strategy, braking, propulsion, isometric, DSI, asymmetry, and "what may be missing"), and an optional chat. The chat answers from a built-in knowledge base offline, or uses Claude when you add your own Anthropic API key (stored on the device only; athlete names are never sent).
- **OVR Force fields** in testing: takeoff velocity, mRSI, time to takeoff, countermovement depth, braking and propulsive force/impulse/RFD, asymmetries with side, and Force-mode isometric metrics.
- **Session logger**: log every set (load, reps, rep velocities, RPE) during training. Velocity sets save to the athlete's VBT section, which shows session history, the L–V profile and an estimated-1RM trend.
- **Group testing grid** for weekly speed testing.
- **Training philosophy** page, used in reports and by the AI.
- **Exercise library** expanded to 226 exercises.
- **Brand appearance** option (black & gold).

### New in v1.2
- **Sync iPhone ↔ Mac** (Settings → Sync): automatic and end-to-end encrypted with your passphrase, stored in a private GitHub repository you own. Works offline and catches up when you reconnect. Edits from both devices merge, and deletions carry across.
- **Weekly backup routine**: a reminder schedule (weekly, every 2 weeks or monthly), plus steps for saving straight to iCloud Drive.
- **Import results** (Athletes → Import): reads any CSV/spreadsheet export, such as OVR Connect. Columns and units are detected automatically, you can filter rows by test type, multiple trials are combined, names are matched, and your mapping is remembered.
- **Gym Floor mode**: today's sessions with a live clock, per-athlete attendance, one-tap Log / Quick test / Note, and a keep-screen-on option.
- **Leaderboard & all-time GSP records**: rankings for every test and tested 1RM, filtered by period, sex, age group and sport, with a podium. Records update instantly, including record history and a "new record" alert on the dashboard.

## Putting it on your iPhone and Mac (one-time, ~10 minutes, free)
The app needs to be served once from a secure (https) web address. After that it runs offline.

**GitHub Pages (free):**
1. Create a free account at github.com and click **New repository**. Name it something like `phq`.
2. Click **uploading an existing file**, drag in **everything inside the `docs` folder** (index.html, sw.js, manifest.webmanifest, the icons folder), then **Commit**.
3. Go to **Settings → Pages**, set Source to **Deploy from a branch**, pick `main` and `/ (root)`, then **Save**.
4. After about a minute your app is at `https://YOUR-USERNAME.github.io/phq/`.

Note: free GitHub Pages needs a public repository. That makes only the app's code public. Your athletes' data is never uploaded anywhere; it lives only on your devices.

**Install:**
- **iPhone:** open the link in **Safari** → **Share** → **Add to Home Screen**.
- **Mac:** open the link in **Safari** → **File → Add to Dock** (macOS Sonoma or later).

## Moving data between iPhone and Mac
**Sync (recommended, v1.6 setup):**
1. On the device that has your data (usually the Mac), go to **Settings → Sync → Set up sync** and follow the 3 steps: create a private GitHub repository, create an access key, choose a sync passphrase.
2. The app then shows a **setup code**. Send it to your other device (AirDrop, Messages or Universal Clipboard).
3. On the other device, open the app and tap **Connect to my other device** (on the welcome screen or the empty dashboard), or go to **Settings → Sync → Connect with setup code**. Paste the code and type your passphrase. Everything downloads, and from then on changes sync both ways automatically.
4. Set a **security code** (Settings → Privacy). It applies on all synced devices and is asked for every time the app opens. If you forget it, **Forgot?** on the lock screen resets it with your sync passphrase.

**Without sync**, each device keeps its own copy. Without sync, each device keeps its own copy. In **Settings → Backup & sync**, tap **Export backup** on one device. Send the file with AirDrop or iCloud Drive, then use **Import backup → Merge** on the other device. Merging keeps the newest version of every record and carries deletions across.
Export a backup regularly; the dashboard reminds you every 14 days.

## Developing
See **CLAUDE.md** for the full maintenance guide. Run `npm test` before every push (it builds the app and runs all end-to-end suites).

Source lives in `src/` (fonts in `src/fonts`, all SIL Open Font License). Run `node build.mjs` to rebuild `docs/`, which contains a single self-contained `index.html` plus the offline service worker.

### New in v1.3
- **Estimated 1RM** for back squat, front squat, bench press and trap bar deadlift, calculated only from your data:
  - **Load–velocity method**: the fastest rep (or a set average of 1–2 reps) at 3+ loads from the last 6 weeks, extrapolated to the athlete's velocity threshold. The threshold comes from, in order: the measured velocity of their tested 1RM rep, a calibration from their tested max, or the research value.
  - **Reps × RPE method**: sets with RPE ≥7 and ≤10 reps to failure, using the mean of the Epley and Brzycki equations.
  - Both methods are combined by confidence, and the app warns when they disagree by more than 8%. A tested max from the last 4 weeks is used as-is.
  - A **1RM profile test** entry is included, and the same numbers feed %1RM prescriptions and reports.
- **Evaluation tab** on each athlete: CMJ, squat jump and IMTP entered trial by trial, with trial-quality checks (CV, the IMTP 250 N rule). It places the athlete as **Elastic, Strength, Eccentric, Concentric** or Balanced using DSI (Sheppard 2011) and EUR (McGuigan 2006), with history, training priorities and supporting OVR data. The profile also appears in progress reports.

### New in v1.4
- **Cloud backups** (Settings → Sync → Cloud backups): every sync is kept as an encrypted version. You can preview any version and restore it on all devices, and a restore can be undone.
- **Custom tests** (Settings → Custom tests): add your own tests with a name, type of result, unit and whether higher or lower is better. They appear in test entry, group testing, gym floor, charts, the leaderboard and records, reports, and CSV import/export.
- **Security hardening**:
  - A strict browser security policy: only the app's own code can run, and it can only connect to Anthropic and GitHub.
  - All imported or synced data is validated.
  - Passcode lock-out after 5 wrong tries.
  - Sync token expiry reminders and a Security checklist in Settings.
- **Automated tests in the repository** (`npm test`, 8 suites) and a maintenance guide (`CLAUDE.md`).

### New in v1.5
- **RIR ↔ bar speed.** "Reps in reserve" is now an intensity option, and any load or %1RM prescription can have an RIR stop. For each exercise the app shows the expected speed of every rep, the speed at which to stop the set, and the expected set average.
  - Back squat uses the GSP reference chart. Other lifts take your own chart (VBT page → RIR ↔ bar speed → Edit chart).
  - Each athlete's chart personalises itself after 3 sets logged with each rep's speed and an RPE.
  - While logging, each set shows its estimated RIR and flags when the stop speed was reached early. Based on Morán-Navarro et al. 2019.
- **Weight for every set.**
  - Prescribe one load or a load per set (e.g. `185, 205, 225`).
  - In the session log, changing a weight fills the sets below it until you edit those, and each exercise shows "Last time".
  - Unsaved entries are kept on the device, so you can switch between athletes mid-session.
  - One-tap **Log** buttons on the dashboard and the athlete header.
- **Readiness check every visit**: CMJ (jump height, optional mRSI) or an overcoming isometric (mid-thigh pull, isometric squat, other).
  - It's built into the session log and Gym Floor. Each check is compared with the athlete's own recent normal and rated Ready, Slightly down or Fatigued, with what to change today.
  - Checks are kept separate from test results.
- **Training stimulus** on each athlete's Overview: what the last 4 weeks of programming target (strength, power, hypertrophy, speed & reactive, endurance), the trend vs the previous block, sets per week and average RIR. An optional AI summary is available when Claude is connected.
- **Percentiles**:
  - Each athlete is ranked against GSP athletes of the same sex and age group (and sport when 5+ share it), showing group size and reliability.
  - Each athlete is also placed against published norm tables you load, with the source required. Tables can be added one at a time or pasted in bulk.
  - Also shown on the Evaluation tab.
- **10 yd sprint** and **flying 10 yd** tests (max velocity is calculated from the flying 10 yd). The CSV import now recognises these, 5-10-5, broad, vertical, depth jump and RSI columns, keeps every trial, and matches athletes by first name when that's unique.
- Fixed: some two-column pages could be wider than an iPhone screen.

### New in v1.6
- **Easy device pairing.** Set up sync once, then connect the other device with an encrypted setup code; no GitHub details to retype. A device joining never overwrites your settings, and sample data is left out.
- **One security code for all devices.** It syncs, is asked for each time the app opens, and can be reset with the sync passphrase.
- **New GSP look**:
  - Black, warm white and gold, with DM Sans and Bebas Neue type.
  - A dark sidebar, a branded dashboard header and new GSP app icons.
  - Now called **GSP HQ**.
- Fixed: the lock screen's **Forgot?** dialog opened behind the lock screen.

### New in v1.7
- **Research AI** (menu → Research AI): ask any strength & conditioning question.
  - Before answering, it searches the research (meta-analyses and position statements first), opens and reads the key papers, cross-checks them and rates the certainty.
  - Answers come as a bottom line, what the research shows, how to apply it, certainty and references.
  - Every reference link is checked against the pages it actually found (✓ or ⚠), and ↗ links quoted passages to their source.
  - Answers are kept on the device. It needs the internet and your Anthropic key; no athlete data is sent.
- **Force Plate AI** stays focused on force plates and points other questions to Research AI.
- **Opens instantly, even offline or on a weak signal.** The app starts from the copy saved on the device and downloads updates in the background, with an **Update** button when a new version is ready.
- **Save status on the phone**: the top bar shows Synced / Saved / Offline · saved. Leaving the app uploads changes straight away.
- **Remembers the device**: the setup code and passphrase are asked for once per device, then only the security code. The phone is asked to keep the app's data permanently, and the app warns when it's open in a Safari tab instead of the Home Screen app.

### New in v1.8
- **Evaluation form**:
  - The most useful force-plate metrics are shown by default: jump height, peak propulsive force, mRSI, time to takeoff, braking RFD, countermovement depth, braking/propulsive asymmetry, and IMTP force at 100 ms.
  - Any other OVR metric can be added with **+ Add metric**, and stays in the form until you remove it.
  - Tap any past evaluation to edit it.
- **Single-leg IMTP** and **isometric calf push** for each leg, with asymmetry (stronger − weaker ÷ stronger), the stronger side and relative strength. A **Single-leg strength** card is on the Evaluation tab, and asymmetry over 10% is flagged in insights.
- **Movement screen**: overhead squat, lateral lunge, forward lunge with PVC and FRC CARs series. Each is scored 1–5 with notes, totalled and compared with the previous screen.
- **Age bands** for the leaderboard and percentiles: 11 & under, 12–13, 14–15 … 28–29, 30+.
- v1.8.1:
  - The movement screen comes first in the evaluation (form and Evaluation tab).
  - New **Speed & agility** section: 0–10 yd, 5 yd build + 10 yd fly and pro agility, 2 trials each. The fastest trial counts, and the 10-yard tests accept the timer's split or its MPH.
  - Speed & agility card on the Evaluation tab.

### New in v1.9
- **Team Testing** (its own section in the menu):
  - **Teams**: save a roster once. Pick existing athletes or paste new ones, one per line ("Jane Smith, F, 4/12/2010"; spreadsheet columns work too). Teams can also be made from the Team / school field.
  - **Test days**: pick the tests (or a quick pick such as Speed & agility), the number of trials, and whether the best or the average trial counts. Speed tests keep the best trial and force-plate trials are averaged by default, the same as the evaluation.
  - **By athlete**: one athlete at a time with every test, then **Next**. **By test**: one station with the whole team in a list. Results save as you go (offline too), absent athletes are marked, and a progress bar shows who is left.
  - While entering, each result shows the athlete's last result and PB, flags a new PB, and warns about likely typos. The 10-yard tests accept seconds or the timer's MPH.
  - **Results**: rankings per test, team average, personal bests, who improved or dropped beyond normal test noise, a full table, CSV export and print. The team page shows the team's progress between test days (same athletes only).
  - Every result is saved as that athlete's own test, so it appears on their profile, charts, leaderboard and percentiles.
- Fix: custom tests measured in weight now save correctly in lb.
- v1.9.1: **Faster adding of new athletes**:
  - A new team asks for Girls / Boys / Mixed, then goes straight to **Add athletes**: type a first and last name, tap **Add** (or press return), repeat. Each athlete is saved as soon as you add them.
  - Sex is filled in from the team, the birth date is optional and formats itself as you type (04122010 → 04/12/2010), names are capitalised, and names already in GSP HQ are added without making a duplicate. × undoes a mistake.
  - **Paste a list** from a spreadsheet, or tick athletes who are already in GSP HQ.
  - During a test day, the **+** button adds a walk-up to the team and the test day and jumps straight to them. Missing sex or birth date can be filled in from the test screen.
- v1.9.2: **Team report** (test day → Results → **Team report**): a branded report in the same style as the athlete progress reports.
  - Key numbers, a summary written from the results (editable), team averages with the change since the last test day (same athletes only), rankings for every test, personal bests and changes, the full results table and your notes.
  - Options: full names or first name + initial, everyone or the top 5 / 10 in rankings, and which sections to include. Settings and notes are saved with the test day and sync between devices.
  - **Print / Save PDF**, or **Share file** (a web page that opens on any device).

### New in v1.10
- **High-school force-plate standards** (your chart, boys and girls, ages 14–18): Poor / Average / Good / Elite for drop landing (relative peak landing force, time to stabilisation), CMJ (jump height, mRSI, time to takeoff, peak propulsive power, braking RFD), squat jump, Abalakov jump and IMTP (peak force, relative peak force, force at 100 and 200 ms, net impulse, peak RFD), plus the EUR (1.05–1.15) and arm swing (10–15%) targets.
  - **Meters on the athlete profile**: Overview has a card with a meter for every graded result, showing the level and what the next level takes. Each metric card on the Testing tab has its own meter.
  - **Percentiles** show the level and a meter next to the GSP percentile, plus the boys’ and girls’ numbers for that test. The Evaluation tab’s percentile card shows the level under each result.
  - **Force Plate AI**: new **HS standards** tab with the full chart, the levels in the analyzer and metric guide, and the AI chat uses your standards.
  - A result reaches a level at the number where your chart starts it; a result in a gap between two levels counts as the lower one. Relative IMTP force is force above body weight ÷ body weight. Outside ages 14–18 the levels show as reference only.
- New metrics: IMTP force at 200 ms, drop landing (peak landing force, relative landing force, time to stabilisation) and calculated relative force at 100 / 200 ms, arm swing gain and braking capacity index. The evaluation form now includes peak power, force at 200 ms, net impulse, peak RFD, Abalakov jumps and drop landing.
- **Peak power** (W/kg and W) is a quick pick on the leaderboard and percentiles.

### New in v1.11
- **IMTP net or gross force** (Settings → Force plate): OVR Force shows Net Peak Force (above body weight) in Force mode and Gross Peak Force (total) in Free mode. Tell the app which one you type and it converts: DSI uses gross ÷ gross, relative IMTP force is net ÷ body weight, and IMTP peak force in newtons is graded as total force (the only reading where your chart’s newton and relative numbers agree). The app asks once, on the profile, the evaluation form and the dashboard.
- **Evidence check on the standards**, with sources: CMJ height and IMTP peak / relative force fit published data; mRSI and time to takeoff are tagged **Provisional** (their bands don’t fit the published data); IMTP RFD and impulse are tagged **Low reliability** (unreliable on portable plates). Tagged results still show, but don’t count toward levels, priorities or reports.
- **Training priorities** on each athlete’s Overview: the top three things to work on (readiness, asymmetry, landing, strength, rate of force, power, elastic ability, braking, arm swing), each with the result behind it, what to do and the research it’s based on, plus the athlete’s strengths.
- **Needs attention** on the dashboard: who is fatigued today, Poor results, open team test days, athletes not tested in 6+ weeks or never, missing sex or birth date, and the IMTP question. Tap an item to go there.
- **Quick fixes on the profile**: one-tap chips to add sex & birth date or the body mass a force-plate test needs.
- **Level changes**: the standards card counts Elite / Good / Average / Poor, lists what went up a level since the last test, and each meter says “▲ up from Average”.
- **Progress reports**: new “Where they stand” high-school standards section (graded results only), and “Focus for the next period” is drafted from the training priorities in plain language.
- **Find** (search button in the top bar, ⌘K / Ctrl+K or /): athletes, teams, test days and pages from anywhere.

### New in v1.12
- **Force plate tests in the exercise library** (new “Force plate testing” category): CMJ, squat jump, Abalakov, drop jump (RSI), 10/5 repeated hops, drop landing, IMTP, isometric squat, single-leg IMTP and isometric calf push. Each lists the metrics it logs; any exercise can be linked to a test.
- **Log them in a session**: put a test in a workout, then in **Log session** type each trial (averaged, as in the evaluation) and the other numbers from OVR’s summary, with live feedback (average, PR, change vs last, typo check) and calculated values (mRSI, relative power and force, DSI, EUR). Saving adds a dated test to the athlete’s testing, so the profile, standards, leaderboard, percentiles and reports update, and earlier tests stay as they were. Re-opening the log edits the same test.
- **Automatic PRs**: new personal records (tests, and lift rep PRs) are announced when you save, marked on the workout card, and listed on a new **Personal records** card on the athlete’s Overview with the change since their first result. A single at RPE 10 saves as a tested 1RM.
- **Reports measure improvement from the first test** (or, if you choose, from the start of the period), with the first and latest dates, and a new “All time” period.
- **Suggestions read the trends**: training priorities, the report’s focus, the dashboard and the Force Plate AI compare each latest result with the average of up to 3 earlier tests, count a change only when it is larger than the test’s typical error, and spot plateaus. A drop that lines up with a training-load spike, a low readiness check or a slower take-off is read as fatigue first.
- IMTP standards now grade IMTP tests only (never an isometric squat).

### New in v1.13
- **Import your past OVR data in one go**: choose several CSV files at once from **OVR Connect** (OVR Force, OVR Jump, OVR Sprint) or any spreadsheet, from the Athletes page, an athlete’s Testing tab (files without names go to that athlete) or Settings.
  - Columns are recognised from their headers (and can be changed): force-plate metrics, jump height, flight time (the height is calculated), contact time, RSI, sprint splits and times, distance + time rows, left/right side, body weight.
  - Each row goes to the right test from its test type (CMJ, squat jump, vertical/Abalakov, drop jump, 10/5 hops, drop landing, IMTP, isometric squat, single-leg IMTP, calf, sprints), and your choices are remembered.
  - Trials are scored as in the rest of the app (force plate averaged, sprints best). Importing the same rows again changes nothing. Results add to a hand-entered test on the same day; tests logged in sessions stay as they are.
  - A preview shows what will be added and what will be skipped; afterwards you can **undo** the import and add sex and birth date for new athletes on one screen.
- **OVR Jump heights are kept apart from force-plate heights** (flight time vs force under the feet): separate trends, PRs, leaderboard and percentile rankings, report rows and Testing-tab cards, and the force-plate standards don’t grade them. Tests you type in and team test days can say which device was used.
- New **20 yd sprint** test (e.g. the split in a 40 yd dash).

### New in v1.14
- **Past results table** (athlete → Testing → **Past results**): enter a whole testing history in one go. One row per test day, one column per test, one Save for everything.
  - Columns start with the tests the athlete does most; quick picks for OVR Force CMJ / IMTP, OVR Jump, sprints and the combine, or add any test. A body mass column is there for relative force and power.
  - Type on the number pad (dates format as you type, **Enter** moves down), or paste a block straight from a spreadsheet: it fills the rows and adds more.
  - Days already saved show their values and can be corrected; clearing a saved value asks before removing it. Tests logged in a session are shown but changed in the session log. New rows can be marked as OVR Jump so their heights stay apart.
- **Add test → Save & add another date**: saves and opens a fresh form for the next date (same device and body mass).

### New in v1.15
- **Tests organised in sections and sub-sections**, in the same order everywhere: Add test, the Testing tab, Past results, team test days, the import column menu, and the leaderboard and percentile pickers.
  - Sprint & speed: Acceleration (yards), Acceleration (metres), Max velocity (flying), Change of direction.
  - Jumps: Vertical, Horizontal. RSI: Drop jump, Repeated hops.
  - OVR Force CMJ: Strategy & timing, Braking, Propulsion & power, Landing, Left–right. Isometric: IMTP, Single-leg IMTP, Calf push, Other.
  - Calculated: Speed, Jumps, CMJ, IMTP, Single-leg.
- **Two flying 10 yd tests**: **5 yd build + 10 yd fly** (the old “Flying 10 yd”, renamed; saved results are unchanged) and the new **10 yd build + 10 yd fly**. The times aren’t comparable, so each has its own trend, PRs, leaderboard and percentile ranking and report row. Both are in the evaluation’s speed section (MPH from the timer is converted), team test days, the Past results “Sprints” quick pick and the importer, which recognises headers such as “10 yd build + 10 yd fly”.
- **Max velocity** is now calculated from the fastest flying segment (flying 10 m, or either flying 10 yd).
- The test history lists each test’s results in that order too. The dashboard’s recent tests now show yard sprints and flying times, and an OVR Jump height there is compared only with the athlete’s last OVR Jump test (and marked “OVR Jump”).

### New in v1.16
- **Easier programming** (no more scrolling for each exercise):
  - **Exercise picker** instead of the long dropdown: search (short names such as RDL, DB, BSS, OHP and CMJ work), the athlete’s recent exercises first with what they did last time, category chips, and tap several exercises to add them in one go, in the order you tap them. Can’t find one? Add it to the library straight from the search.
  - **Compact exercise rows**: sets × reps @ intensity on one line. RIR and velocity-loss stops, rest and notes fold into one summary line; tap it to open. Each exercise takes about half the space it did on an iPhone.
  - **Starts from last time**: an exercise the athlete has done before comes in with its last prescription (“Prefilled from Oct 28”); a new one takes the sets × reps of the row above. Tap an exercise’s name to swap it.
  - The session log’s **Add exercises** uses the same picker.
  - Fixed: **Duplicate** and **Copy week** no longer copy the original’s session log, so a copy is a fresh planned session.
- **Leads tab** (next to Athletes): track everyone who asks about training.
  - Each lead has a name, parent / guardian, phone, email, sport and how they found you, plus four steps: **communicated**, **consult call scheduled**, **evaluation scheduled** and **signed up or not**. Tap a step on the lead’s card to update it; one tap marks “communicated”.
  - Consult calls and evaluations can go on your calendar and stay in step: move or complete one on the calendar and the lead shows it.
  - Leads are grouped by step, with Open / Signed up / Didn’t sign views, search, the sign-up rate and one-tap call, text and email.
  - When a lead signs up, add them as an athlete in one step (name, sport and contact details carried over).
  - Needs attention lists new leads to contact and leads to follow up after their consult call or evaluation. Find (⌘K) finds leads.
  - Leads sync and back up with the rest of your data.

### New in v1.17
- **Compare with the last session while you program**: a new or edited workout shows the athlete’s previous session (say Friday’s while you build Monday): every exercise with what was prescribed and what was actually done set by set (load × reps, bar speed, RPE, PRs, force plate results), plus how the session went (completed, session RPE, minutes, notes).
  - On a Mac or iPad it sits **side by side** with the workout you’re building; on an iPhone it sits above the exercises, and folds to one line if you want the room (it remembers).
  - Under each exercise that was also in that session, a line shows what was done then (“Fri: 4 × 5 @ 225 lb · did 225×5, 235×5 lb”).
  - Pick any earlier session to compare with instead (for example the same day last week).
  - **Add** copies an exercise from that session with the same prescription; **Add the other …** copies the rest.

### New in v1.18
- **Group Sessions tab**: put the athletes in a group and give each one their own program, all on one screen.
  - **New group session**: name, date, time, location and the athletes (tick them, or add a whole team in one tap); it goes on your calendar, and can repeat weekly. Any calendar session with several athletes is a group session too.
  - The **board** shows a column for each athlete with their own program, side by side on a Mac (swipe between them on an iPhone), with their last session above and what they did then under each matching exercise.
  - **Every program saves to that athlete’s own profile as you type** (an ordinary workout on their Program tab, on the session’s date). Each column says when it’s saved; a value out of range is flagged and not saved until it’s fixed.
  - **Add exercises to everyone**: each athlete’s row starts from their own last prescription of that exercise. **Copy** one athlete’s program to others (adding or replacing, optionally with each athlete’s own last numbers). **Log** opens that athlete’s session logger.
  - Take an athlete out of the group (keeping or deleting their program), change who’s in it, or move the session: everyone’s programs move with it. The calendar event has a **Group board** link.

### New in v1.19
- **Evaluation report**: saving a new evaluation opens its report (and every evaluation in the history has a **Report** button).
  - Each result is graded against the high-school standards for the athlete’s sex, with their age at the evaluation: level (Poor, Average, Good, Elite), a level bar and the chart’s numbers for each level. A count of Elite / Good / Average / Poor sits at the top.
  - Numbers and levels only: **no AI text and no conclusions**. The only words are yours: the movement-screen notes and an optional coach’s notes box.
  - Outside ages 14–18 the levels are shown as a reference only; without sex or birth date on the profile the report says what’s missing instead of guessing. Results without a standard (sprints, agility, single-leg IMTP) are listed with “No standard”.
  - **Print / PDF** and **Share**, with your branding.
- **The evaluation is the same, minus three things**: asymmetry, the isometric calf push and the 10 yd build + 10 yd fly are gone from the form, the Evaluation tab and the report. Results already saved are kept (still on the Testing tab) and aren’t touched when you edit an old evaluation.

### New in v1.20
- **Readiness counts your testing**: an athlete’s normal now comes from their earlier readiness checks *and* the results you enter anywhere else: the Testing tab, evaluations, team test days, imports and force plate tests logged in sessions. Force-plate CMJ height and mRSI count for the CMJ check (OVR Jump flight-time heights don’t), and peak force of the same isometric type for the isometric check. One value per day (a readiness check wins over a test that day), last 90 days, same method as before: the average of today’s trials against the average of up to 8 earlier results, judged against the test’s typical error.
- **Unlocks after 3 results**: until an athlete has 3 earlier results of a test, the profile and the session log say how many they have (“1 of 3”) instead of offering the check.
- **Part of every workout**: once unlocked, each workout shows “Readiness check · CMJ · 3 trials” (on the Program tab and in group sessions), and the session log opens with it first. The result updates as you type each trial, and shows on the workout once saved. Gym Floor offers it to unlocked athletes.
- **Philosophy**: “Dynamic double progression” added to your principles: each set progresses on its own within the rep range. You can edit the wording on the Philosophy page.

### New in v1.21
- **Every data point, one tap away**: tap a test on the Testing tab (“All 6 results”), a tile on the Overview or an athlete’s row on the leaderboard to open that athlete’s results page for the test: latest, best, first and the change since the first, a large chart, and a table of every result (newest first) with where it came from (Testing, evaluation, team test day, session log, import, past results), the trials, body mass and the change from the result before. Tap a row to correct or delete that test. OVR Jump results have their own page.
- **Clearer charts**:
  - Up always means better: for times and other lower-is-better results the scale is flipped and labelled “↑ faster”.
  - A shaded band shows the first result ± the test’s typical error, so you can see at a glance which changes are real.
  - The latest value and the best result are labelled on the chart, and the date axis is labelled by month.
  - Small changes are no longer blown up to fill the whole chart.

### New in v1.22
- **Dynamic double progression in the workout builder.** When you add an exercise with a rep range (for example 3 × 6–10 @ 225 lb), each set is filled in from what the athlete actually did last time: sets that reached the top of the range go up a step (about 2.5%, at least 5 lb), the others keep their load. A note on the row explains it (“Sets 1 and 2 reached 10 → +5 lb · Set 3 did 8 of 10 → same load”) with **Undo**. For sessions planned ahead or copied, **Apply double progression** updates them from the latest logged session. The session log then starts each set at its own load.
- **High-school levels on the results chart.** A test’s results page now shows dashed lines for the athlete’s current level and the next one (boys’ or girls’ GSP standards), and says how far there is to go (“Good from 14 in · 0.2 in to go”).
- **Fatigue meter on every athlete profile.** Built from the readiness checks you enter: the latest reading on one scale (above normal · ready · slightly down · fatigued), the exact change vs the athlete’s normal, the advice for today, a trend chart of recent checks and a count for the last 14 days. A small chip in the profile header shows it on every tab; an old reading is marked as old.
- **Full check-up (security, bugs, layout):**
  - Security: every screen and form was tested with booby-trapped names and notes: nothing runs or renders as code.
  - Bugs: the whole test suite now also runs as if it were a Sunday evening (Eastern time), New Year’s Eve (Pacific) and the day clocks change.
  - Fixed: isometric squat results were mixed into IMTP charts and rankings; now each test type has its own cards and pages.
  - Layout: Research AI’s suggested questions no longer run off the phone screen; Leads, Percentiles and Reports fit the iPhone SE; the open athlete tab stays in view; small links and buttons are easier to tap; charts have more breathing room.

### New in v1.23
- **Progress reports compare with the initial evaluation and with last month.** For each test the report now shows the athlete’s first result (their initial evaluation), their best result last month and their best this month, with the improvement since the evaluation and since last month. A test they didn’t do last month says “no test”. Weekly, 3-month and yearly reports say “last week”, “3 months before” and so on. The drafted assessment mentions both (“Compared with Maya’s best results last month: CMJ height 13.0 in → 14.0 in (+7.6%)”). On a phone, including a report a parent opens from a shared file, each test becomes its own small block so nothing runs off the screen. “First test only” and “Last result before this period” are still there under **Compare with**, and reports saved before this version open as they were.

### New in v1.24
- **The progress report and the initial evaluation report are now clearly different.**
  - **Initial evaluation report** (the starting point): titled “Initial Evaluation” with a dark “Starting point” band. It shows the results of that day graded against your standards, and nothing else. A later evaluation is titled “Re-evaluation” and names the date of the initial one. The shared file is named “…-Initial-evaluation-….html”.
  - **Progress report** (the change): a green “Progress” band says what it compares with (“How Maya has improved since the initial evaluation (Aug 20) and since last month”). The highlights count the tests improved since the evaluation and since last month. The standards section is now “Levels: then and now”, each test’s level at the evaluation and now (“Average → Good, ▲ Up 1 level”), instead of repeating the evaluation’s grades.
  - Each report’s screen links to the other.
  - On a Mac, where the report preview sits beside the settings, the report adapts to the narrow preview the way it does on a phone.

### New in v1.25
- **A new, professional look: navy and blue.** Crisp light-grey background and white cards (no more beige), blue for everything you tap, a navy sidebar and dashboard banner, and clean titles. Dark mode is deep navy. Green, amber and red still mean better, watch and worse; gold now only marks achievements (PRs, records, the podium and the Elite level). The Home Screen icon is navy and blue too (iPhone keeps the old icon until you remove the app from the Home Screen and add it again; your data stays).
- **Reports in navy and blue.** If your report colours were still the old black and gold, they switch once to navy and blue. **Settings → Branding** now has one-tap colour sets (Navy & blue, Kelly green, Slate & teal, Black & gold), and any colour you choose is kept.
- **Double progression, easy to see:**
  - Each athlete’s **Program** tab starts with a **Double progression** card: every exercise on it, what each set did last time and the next load for each set (“Next: ▲ 230 · ▲ 230 · 225 lb · 2 sets up”).
  - The workout builder has a **Double progression** strip with **How it works**, and each row says why it isn’t progressing yet (“Write the reps as a range”, “starts once it has a logged session”, “tap Apply double progression”).
  - In the session log, an exercise on double progression shows its target, and a set that reaches the top of the range shows **▲ +5 lb next time** as you type.
  - It works on exercises prescribed by **Load** with a **rep range** (e.g. 3 × 6–10 @ 225 lb).

### New in v1.26
- **Sprint times in the session log.** Sprints, starts and timed agility drills (acceleration and flying sprints, hill and resisted sprints, Pro Agility, 505, L-drill, T-drill…) now log **a time per rep** instead of load × reps. As you type you see the best, the average, the speed when the distance is in the prescription (e.g. 1 × 15 m → “15 m at 6.5 m/s (14.6 mph)”) and the change from last time. **Add rep** adds a box. Every exercise’s **Log in sessions as** setting (Automatic / Times / Sets & reps) is in the library.
- **Sprint tests you can program**: 10 yd, 40 yd dash (10 and 20 yd splits optional), 10 m, 20 m, 30 m, flying 10 m, flying 10 yd (5 yd build), Pro Agility and 505, under **Sprint testing** in the library. Log the trials in the session: the best time of each distance saves to the athlete’s testing (Testing tab, PRs, leaderboard, reports), with PRs and the change from last time shown as you type.
- Workout cards, the compare card and “Last time” show logged times.
- Safety: session log rows from a backup or sync file now load as numbers only.

### New in v1.27
- **Athletic profile** at the top of every athlete’s Overview: a **Strength × Speed & power quadrant** (Strong & fast · Fast, needs strength · Strong, needs speed · Build both) with a dot for where the athlete stands now and a faint trail of where they stood after earlier test days. It moves as soon as you add a result.
- Under it, a **2×2 grid** (Speed, Power, Strength, Reactive & landing) lists **every test you log**, tested 1RMs included, with the latest result, its level and the trend (▲ better, ▼ worse, → plateau, = within normal noise). Less-used force-plate numbers fold under “more results”.
- **References you can check**: force-plate tests use your high-school standards; other tests use a published percentile table for the athlete’s sex and age. Built in: **broad jump, girls and boys 6–18** (Ortega et al., *Br J Sports Med* 2023; 1.3 million results, European youth, general population). A test with neither is listed but not scored. No published high-school sprint or agility table could be checked against its source, so sprints aren’t scored until you add one on the Percentiles page (with its source); then the chart uses it automatically.
- One scale for both: Poor / Average / Good / Elite on your standards, or below the 25th / 25th–75th / 75th–90th / 90th+ percentile on a table. Only graded results from the last 12 months count.
- Percentiles page: built-in tables show as one read-only row that opens the full table with its source.

### New in v1.28
- **Readiness checks go into the athlete’s test history.** Each check (CMJ or isometric) is also saved as a test result: the average of its trials, like your other force-plate results. It shows on the Testing tab and results charts (labelled “Readiness check”), counts for **PRs** (with the 🏆 alert, in the check or the session log), the leaderboard, percentiles, progress reports and the athletic profile.
- Checks you saved before this version are added to the history automatically.
- Editing a check updates its result; clearing it removes it. If you edit or delete the result itself on the Testing tab, your change is kept. The fatigue meter still compares each check with the athlete’s normal and doesn’t count the copy twice.
- Imports and the Past results table never write into a readiness result.

### New in v1.29
- **A cleaner Athletes tab.** Every athlete is one row with the same columns: name with age, sport, position and school; readiness; last test; next session (a calendar session or a program not yet logged). On the Mac the columns line up under a header; on the iPhone each row stacks neatly.
- **Quick filters** at the top: **In today**, **Due for testing** (no test in 6 weeks) and **Down or fatigued** (a readiness check in the last 7 days). Tap one to show just those athletes, tap again for everyone. Active / Archived / All show how many each has, and you can now sort by readiness.
- **Calmer avatars**: a soft tint of each athlete’s colour with darker initials, instead of a solid bubble, everywhere in the app.
- **A tidier athlete header**: name with sport · position · school (and teams) underneath, the buttons on the right (a full-width row on the iPhone), and the key facts in one aligned row: age, height, mass and readiness.
- **The six profile tabs fit on the iPhone** without scrolling (Overview, Eval, Tests, Program, VBT, Notes).

### New in v1.30
- **Group sessions show everyone at once.** A session now opens on an **Overview**: a card per athlete with their exercises, sets × reps and loads, in a grid that wraps (three or more across on the Mac, one under another on the iPhone), so the whole group is on one screen with no sideways scrolling. Each card says whether the session is logged, shows today’s readiness, and has **Edit**, **Log** and **Copy**.
- **Edit** (the switch at the top, or Edit on a card) opens the column-per-athlete board at that athlete, as before; what you add there shows on the Overview straight away. A new session with nothing programmed opens on Edit, and the board remembers the view you pick.
- A cleaner header: date, time and place, then **athletes · programmed · logged** counts, with the buttons laid out neatly on the iPhone.

### New in v1.31
- **Gym Floor shows each athlete’s program.** Every athlete in today’s sessions gets a card: name, readiness, **Here / No-show**, today’s program (each exercise with sets × reps and load, ✓ as it’s logged, “2 of 5 logged”), a big **Log session** button, and Ready? / Test / Note. Cards sit side by side on the iPad and Mac.
- **A cleaner, quicker session log.**
  - A progress bar stays at the top (“9 of 14 sets done · 2 of 5 exercises complete”) with a button per exercise to jump to it.
  - Each exercise is a numbered card (✓ once every set is done) with one header row (Set · lb · Reps · m/s · RPE · Done) instead of labels on every set.
  - Every set starts with the plan. Tap **✓** as a set is done, or change the numbers (a changed set counts as done); **All done as planned** ticks a whole exercise.
  - Once you tick sets, only ticked or changed sets are saved, and the toast says how many were left out. If you don’t tick anything, every filled set is saved, as before. Reopening a log shows the saved sets as done.
- **Group sessions on the athlete’s Program tab** are tagged “Group session · name”, linking back to the group board (the program and what you log there were already saved to the athlete).

### New in v1.32
- **The countermovement jump logs jump height, not load.** In the session log each CMJ set has a **Height (in)** box instead of lb, with Reps, RPE and ✓ as before. Under the sets you see the best, the average and the change from last time’s best, and “Last time” lists the earlier heights. Type the height for each set (the best jump of the set if you measure every rep); a height over 60 in turns red.
- **No load on the program either.** In the workout builder the CMJ is sets × reps only, and the Program tab, Gym Floor and group cards show no load for it. A CMJ you programmed with a load before shows none, and the old load is cleared the next time you save that workout. Double progression never applies to it.
- **What was logged**: “Logged: 19.5 in × 3, 20 in × 3 · best 20 in” on the Program tab and in the compare card. Heights follow your units (cm in metric).
- **The library decides.** Any CMJ by name counts automatically, except loaded ones (weighted, trap bar, dumbbell…), and the force plate CMJ Test keeps its own trials. Under **Log in sessions as** you can set any other exercise to **Jump height**, or the CMJ back to **Sets & reps**.

### New in v1.33
- **The 5 yd build + 10 yd fly logs in seconds.** A flying sprint you add yourself (“5yd build + 10yd fly”, “Flying 10 yd (5 yd build)”, “10 m fly”) is logged as a time per rep in seconds, whatever category it’s in. Before, it got times only under Speed & agility and lb × reps anywhere else.
- The speed is worked out over the fly, not the build-up: “Best 1.08 s · 10 yd at 8.5 m/s (18.9 mph)”, with the change from last time’s best.
- Anything you file under **Sprint testing** now logs times too. Chest flies (dumbbell, cable, reverse fly) are never mistaken for sprints, and the starter library is unchanged.
- To save the best time to the athlete’s testing (Testing tab, PRs, leaderboard), use the library’s **Flying 10 yd Test (5 yd build)**. Under **Log in sessions as** you can still set any exercise to Times or Sets & reps by hand.
- Sessions logged before as lb × reps keep what was typed.

### New in v1.34
- **The evaluation is done on OVR Jump** (the force plate is gone). It keeps the **movement screen** and **speed & agility**; the jumps are now:
  - **Countermovement jump (CMJ)**: 3 trials on OVR Jump, the average counts.
  - **Non-countermovement jump (NCMJ)**: the squat jump, 3 trials, the average counts, with the **CMJ ÷ NCMJ ratio** (the eccentric utilisation ratio) shown live against your chart’s target of 1.05–1.15.
  - **Depth jump**: 3 trials of jump height, RSI and ground contact time from OVR Jump. The trial with the best RSI counts, so its three numbers belong together. Contact time can be typed in seconds or milliseconds.
  - **Broad jump**: 3 trials, the best counts.
- **Removed from the evaluation**: the IMTP, the single-leg IMTP, the drop jump, the force-plate CMJ metrics, the Abalakov jump and drop landing.
- **The evaluation report** follows the new sections (CMJ, NCMJ with the ratio, depth jump, broad jump). OVR Jump heights are shown but marked “OVR Jump: not graded”, because your jump-height standards are for force-plate heights. The CMJ ÷ NCMJ ratio is graded against its target.
- **The Evaluation tab** has a **Jumps** card (CMJ, NCMJ, the ratio, depth jump and broad jump, with the change from the last test). The force-plate profile (DSI and EUR) only shows for athletes with force-plate evaluations.
- **Older force-plate evaluations are unchanged**: their reports keep the IMTP and the other force-plate sections and grades, and editing one keeps every result the form no longer shows.

## Security & privacy summary
- **No servers or logins to hack.** Data lives on your devices. The optional cloud copy is encrypted on the device (AES-256-GCM, with the key derived from your passphrase) before it reaches your private GitHub repository.
- **No third-party code** runs in the app. A hash-pinned Content Security Policy blocks injected scripts and stops data being sent anywhere except Anthropic (only if you use the AI) and GitHub (sync).
- **Secrets stay on the device**: the API key, token and passphrase are never included in backups or synced data. Athlete and lead names are never sent to the AI.
- **Your part**: turn on the passcode lock and your device passcode/Face ID, enable two-factor authentication on GitHub, set a spending limit on your Anthropic key, and keep your sync passphrase in a password manager.


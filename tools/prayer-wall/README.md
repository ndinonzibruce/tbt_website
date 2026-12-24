# TBT prayer wall: setup

Status: set up and deployed (sheet "TBT Prayer Wall"). The address is already in `js/prayer-config.js`.
The steps below are for rebuilding it or moving it to a different account.

The website pages (`/prayer` and the "Pray for Each Other" section on `/band`) read and write to a
Google Sheet through a small Google Apps Script. Until the script's address is pasted into
`js/prayer-config.js`, the prayer page shows "opening soon" and the band section stays hidden.

## One-time setup (about 5 minutes, signed in as the TBT Google account)

1. Go to sheets.google.com and start a **Blank spreadsheet**. Name it "TBT Prayer Wall".
2. **Extensions → Apps Script.**
3. Delete the starter code, paste in everything from `Code.gs`, and click **Save**.
4. In the function dropdown pick **setup**, click **Run**, and approve the permissions
   (Google warns the app is unverified because you wrote it: Advanced → Go to project → Allow).
5. **Deploy → New deployment →** gear icon → **Web app**.
   Execute as: **Me**. Who has access: **Anyone**. Click **Deploy** and copy the **Web app URL**.
6. Paste that URL between the quotes in `js/prayer-config.js` and push.

If you ever change `Code.gs`, redeploy with **Deploy → Manage deployments → pencil → New version**.

## The group word (keeps strangers off the wall)

The request form asks for a group word. The script checks it, so it can't be skipped from the page.

- **Set it:** Apps Script, Project Settings (the gear), Script Properties, add `POST_WORD` with the word as the value. It takes effect right away and needs no new deployment. Capital letters and spaces don't matter when people type it.
- **Change it:** edit the property value. Phones that remember the old word are asked for the new one on their next try.
- **Turn it off:** delete the property.
- **Never put the word in this repository.** It is public. Tell people in the group chat or in person.
- If a request is refused for a wrong word, the script also counts it. After 30 wrong tries in an hour it pauses guesses for everyone until the hour ends, and the message tells people to text the team.
- Test locally with `POST_WORD="blue door" python3 tools/prayer-wall/mock_server.py 8787`.

## Answered prayers, topics, and the private link

- After posting, a poster gets a private link (also remembered on their phone) to **mark their request answered** with an optional one-line update, **undo** that, or **remove** the request.
- Only a scrambled version of that link is kept (the **TokenHash** column). Requests posted before this feature have none; mark those answered in the sheet yourself.
- To do it yourself in the sheet: set **Answered** to `yes` and write the **Update**, or set **Status** to `hidden`.
- Answered requests stay on the wall for 14 days after being answered (or until the normal 30 days, whichever is later).
- Topics are Health, Family, School, Faith (change `TOPICS` at the top of `Code.gs` and the chips in `prayer.html`/`js/prayer.js`).
- **Card looks:** the wall is a feed of colored squares. The poster picks one of 8 looks (a color and a font: cream, night, ocean, gold, wine, sage, peach, ink) on the share form (cream is pre-selected), and it's saved in the **Look** column (column N; `setup` adds the header). Requests with no look (older ones) get a steady one worked out from their ID. To add or rename a look, change `LOOKS` in `Code.gs` and `LOOKS`/`LOOK_NAMES` in `js/prayer.js`, then add a `.look-NAME` rule in `css/styles.css`. The extra fonts (Playfair Display, Caveat, Oswald) load from Google Fonts only on pages that show a card.
- After editing `Code.gs`: paste it in, run `setup` once (it only rewrites the header row), then **Deploy → Manage deployments → pencil → New version**.

## Prayer update emails (optional, for the poster)

- On the share form a poster can tick **Email me when someone prays for this request** (public requests only). Their email goes in the **Email** column; **Notified** (like `p4n2`: prayers and names already reported) tracks what the last email covered.
- `sendPrayerNotifications` runs once a day (about 8pm, in the script's time zone) and sends **one** email per subscribed request that was prayed for since the last one, never one per tap. It sends at most `PRAYER_EMAILS_PER_RUN` (60) a day; the rest go out the next day. It comes from the script's account, signed "The Bible Talks Prayer Wall", and replies go to `NOTIFY_EMAIL`.
- **Set up the daily run once:** in the Apps Script editor pick `installPrayerNotificationTrigger` and Run. It is safe to run again (it never makes a second trigger).
- The email is cleared from the sheet when the request is answered, removed, hidden, or past its 30 days (the daily run does the sweep), or when the person follows the **Stop these emails** link (`/prayer#stop=ID:TOKEN`, signed with a secret kept in the script's properties). It is never returned by the website's list, and never put in the staff emails or the leaders' summary.
- Separately, with no email at all, a returning poster sees a banner ("3 people prayed for your request") on the prayer page and homepage, worked out in their own browser from the counts.

## Who gets emails

**The addresses are not in this repository, because it is public. Never add one here.** They are in the Apps Script editor under **Project Settings (the gear) → Script Properties**, separated by commas: `NOTIFY_EMAIL` (the pastor), `NOTIFY_BCC` (TBT staff) and `NOTIFY_LEADERS` (church leaders). After a change, run `checkAddresses` and open the log: it shows how many are on each list and sends nothing. If a list is empty, the weekly summary fails with an error and the instant emails go to the sheet's owner with a note.

- **Pastor Bruce** (main recipient) and the **three TBT staff** (blind copy) get an instant email for every new request (public and team-only), report, and answered prayer.
- **Church leaders** (`NOTIFY_LEADERS`) get only a **weekly summary**, Mondays at about 9pm Eastern (a weekly time trigger on `sendLeaderDigest`; the first scheduled one is **Nov 9, 2026**, set by `SUMMARY_STARTS_AT`). It lists new public requests and public requests marked answered since the last summary, with the names the wall shows and no topic labels. They never get team-only requests, reports, or the instant emails. The summary is built from public, live rows only, and is sent only when there's something new.
- A first summary covering Oct 29 to Nov 1 was sent once by hand (`sendLeaderSummaryNow`) on Nov 1, 2026.
- To see what the next summary would say without sending anything, run `previewLeaderDigest` and open the log. To send one right now, run `sendLeaderSummaryNow`. `resetDigestWindow` moves the summary's clock back N days (sends nothing).
- Google caps an account at about 100 email recipients a day. The weekly summary uses 17 recipients a week however busy the wall is, which keeps room for the instant staff emails.

## Running it

- Every new request is emailed to `NOTIFY_EMAIL` (see "Who gets emails").
- To hide a request, change its **Status** cell to `hidden` in the sheet. Set it back to `live` to restore it.
- Requests marked `team` in **Visibility** never appear on the site. Everyone gives a first and last name; anonymous posts are not accepted.
- A request reported 3 times is hidden automatically. Wall requests older than 30 days drop off (they stay in the sheet).
- Links, email addresses, and phone numbers are rejected, and a flood of submissions is slowed down.

## Testing without Google

- Logic tests: `osascript -l JavaScript tools/prayer-wall/test.js`
- Pages against a local stand-in: `python3 tools/serve.py 8125` and `python3 tools/prayer-wall/mock_server.py 8787`,
  then open `http://localhost:8125/prayer?endpoint=http://localhost:8787/`

# Discord Toolbox

A Tampermonkey userscript by [@cel3bi](https://github.com/cel3bi) that cleans up your own Discord DMs.

It deletes your messages in the chats you pick, then can close, unfriend, block, ignore or leave. A whitelist keeps the people who matter out of it. Delete shows what goes and asks once, then runs.

It runs in Discord in the browser only: discord.com, ptb.discord.com and canary.discord.com. **It does not work in the Discord desktop app.**

## Install

1. Install [Tampermonkey](https://www.tampermonkey.net/) in Chrome, Edge, Firefox or another desktop browser.
2. Open [discord-toolbox.user.js](https://github.com/cel3bi/Discord-Toolbox/releases/latest/download/discord-toolbox.user.js) from the latest release.
3. Tampermonkey shows the script. Click **Install**.
4. Open or reload Discord in the browser. The DT button appears at the bottom right. **Alt+Shift+D** opens and closes the panel.

[INSTALLATION.md](INSTALLATION.md) covers updates, removal and checking the download.

## The risk

- **Deleted messages can't be recovered,** by you or by Discord.
- **Discord's terms don't allow automating user accounts.** Using this tool puts your account at risk.
- It keeps to Discord's rate limits and stops for captchas, but it can't remove that risk.
- It never solves captchas and never tries to hide what it is.

## The tools

### DM Cleaner

One screen: choose who to show, tick the chats, choose how much goes and what happens after, then Delete.

- **Finding.** It lists your open DMs and group DMs.
  - It also finds closed DMs with friends, blocked people and requests, without reopening them.
  - "Find every chat I wrote in" searches all your DMs. You can also import your Discord data package; only its chat list is read, on your computer.
  - Each row shows the person, whether they're a friend, how many of the messages there are yours, and your first and last dates.
  - Finding changes nothing: no chat is reopened or marked read.
- **Picking.**
  - Show all chats, friends, not friends (blocked people, requests and deleted accounts included) or group chats.
  - Click a row to tick it, use the box above the list to tick or clear every chat shown, and shift-click for ranges. Rows keep their place while counting runs.
  - More filters: quiet for N months, how many of your messages, and "only I talked".
  - Starred people are your whitelist. They're never touched and can't be selected.
- **Delete and Then.** Under the list: delete all your messages, those older than 30 days or a year, or all but your newest 50; then nothing, close, unfriend, block, ignore or mute. Group chats are left instead of closed, and the line under the choices says what happens to each kind. More options holds the rest.
- **Presets.** One click fills in a common combination:
  - Not my friends: wipe, then block. The opposite is only my friends: wipe, then unfriend, or stay friends.
  - Strangers who never replied; friends who never replied.
  - People I blocked; pending requests; deleted accounts.
  - Every group: wipe and leave quietly.
  - Quiet for a year; clean slate.
  - Keep only my last 50 everywhere; older than a year everywhere.
  - Photos, files and links only; take back my reactions.
- **What goes.**
  - All your messages, a date range, "keep my last N" or "older than N days".
  - Optionally only some kinds: text, a pattern, attachments, images, files, links or voice messages.
  - Pinned messages are skipped by default.
  - It can also remove your reactions on their messages, unpin, save a copy of each chat first (JSON and HTML, both sides) and run a thorough history walk.
- **What happens after.** Keep the DM, close it, unfriend, block or ignore (then close), mute, or leave a group (silently if you like). You can also clear your note and the friend nickname, and override the default for any one chat.
  - After-actions only run once that chat's wipe has finished and been verified.
- **Delete and run.**
  - Delete asks once, like Insta Toolbox: the chats, what goes, about how many of your messages, what happens after and the account. Confirm, and it runs. The confirm button waits a moment, so a double click can't start a run.
  - Chats not counted yet are counted as the run goes.
  - **Dry run** is optional. It counts exactly what would go in each chat, with reactions and a time estimate, and you can start the run from there. While it counts, Delete now skips the wait.
  - While it runs you see progress per chat, a pace and time left, and Pause, Resume, Skip and Stop. "Watch it" opens each chat as it is cleaned; Discord then marks it read.

### People

- Friends, requests, blocked and ignored, with search, filters, stars and mutual servers on demand.
- Bulk actions: unfriend, block, unblock, ignore, unignore, cancel or decline requests, clear notes and remove nicknames. The button names the action and the count, such as Unfriend 3, and asks once.
- Presets: Unfriend people I've never messaged, Clean slate, and Exit plan for one person.
- Before any unfriend, your friend list is saved to History and downloaded as a CSV.

### Tidy up

Nothing here deletes messages.

- Close empty DMs, DMs quiet for N months and DMs with deleted accounts.
- Leave group DMs, or just the empty ones. You tick each group to leave; none are ticked to start with.
- Cancel old outgoing requests, decline incoming ones and clear message requests.
- Mark all DMs read.

### History

- Every run and dry run: what was picked, what was verified, and why it ended.
- Undo where Discord allows: unblock, unignore and reopen a DM. Taking back an unfriend sends a friend request, so it asks first too.
- Export as JSON or CSV, or clear it.
- It never stores message text or your sign-in.

### Settings

- **Speed:** Careful (the default) or Normal. There is no faster setting, because Discord limits deletes per chat.
- **Starred:** star people by pasting usernames or IDs, or star all your current friends.
- **Defaults:** the after-action, skipping pinned messages, theme (follow Discord, light or dark), notifications and the keyboard shortcut.
- **Rolling auto-clean:** keep only your last N days in the chats you choose.
  - It checks at most once a day while Discord is open and deletes at most 500 messages a day.
  - It logs to History.
  - It never closes, blocks or unfriends.

## How it works

- It uses Discord's own web requests from the page, the same ones the Discord client sends. It does not click through the interface.
- Your sign-in is read from the page when needed and kept in memory only. It is never stored, logged or sent anywhere but Discord. See [SECURITY.md](SECURITY.md).
- Discord's web replies carry no rate-limit budget, so the toolbox paces itself and slows down whenever Discord asks.
- Progress is checkpointed. After a reload, an unfinished run comes back paused and needs a new review before it continues.

## Licence

MIT. See [LICENSE](LICENSE).

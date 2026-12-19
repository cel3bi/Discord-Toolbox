# Discord Toolbox

### Latest version:

**Version 1.0.0** is by **cel3bi**. It cleans up your own Discord DMs from a panel inside Discord in the browser: delete your messages in the chats you pick, then close, unfriend, block, ignore or leave. **Delete** shows what goes, asks once, then runs. The panel follows Discord's own look, light or dark.

**Tool highlights:**
- DM Cleaner: wipe your messages in any chats, with **Friends**, **Not friends** and **Groups** one click away
- People: bulk unfriend, block, unblock, ignore and handle friend requests
- Tidy up: close dead DMs, leave groups, clear requests and mark everything read
- History with undo, and a rolling auto-clean
______________
**Install the latest stable version [here](https://github.com/cel3bi/Discord-Toolbox/releases/latest/download/discord-toolbox.user.js)*** - **New here? *See the steps below***

**Please note: this install button always serves the latest published release; existing installs update in place.*

## New User Steps: Install in about a <ins>minute<ins>

It runs in Discord in a desktop browser: discord.com, ptb.discord.com and canary.discord.com. **It does not work in the Discord desktop app.**

1. Install [Tampermonkey](https://www.tampermonkey.net/).

2. **Chrome, Edge or Brave only:** open Tampermonkey's details in your browser's extensions page (`chrome://extensions/?id=dhdgffkkebhmkfjojejmpbldmpobfkfo` in Chrome). Turn on **Allow User Scripts**. Firefox and Safari skip this step.

3. Click **[Install Discord Toolbox](https://github.com/cel3bi/Discord-Toolbox/releases/latest/download/discord-toolbox.user.js)**, then click the **Install** button on the left below the script details.

4. Open or reload [Discord](https://discord.com/channels/@me). Click **DT** at the bottom right. If it is hidden, press `Alt+Shift+D`.

5. The first time, read the short note on the risk and choose **I understand**.

## You're done, enjoy! :)

Need help or found a bug? [Submit a ticket](https://cel3bi.com/contact/) or [open an issue](https://github.com/cel3bi/Discord-Toolbox/issues).

### Like my work?

[![Buy me a coffee](https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png)](https://www.buymeacoffee.com/slaveofsolace)

See [Installation](INSTALLATION.md) for updates, checking the download and removing it.

![Discord Toolbox DM Cleaner in Discord's dark theme](docs/media/discord-toolbox-preview.png)

## What it does

- **DM Cleaner** lists your open DMs and group DMs, finds closed DMs with friends, blocked people and requests without reopening them, and counts how many of the messages in each are yours. Show all chats, friends, not friends or groups, tick the chats, choose how much goes (all, older than 30 days or a year, all but your newest 50, or your own dates and kinds) and what happens after (nothing, close, unfriend, block, ignore, mute or leave). **Delete** asks once and runs. **Dry run** counts exactly what would go first, if you want it.
- **Presets** fill in common jobs in one click: not my friends (wipe, then block), only my friends, strangers who never replied, people I blocked, pending requests, deleted accounts, every group, quiet for a year, keep my last 50, photos, files and links only, and more.
- **People** shows friends, requests, blocked and ignored people, with search, mutual servers and "never messaged". The button names the job, such as **Unfriend 3**, and asks once. Your friend list is saved and downloaded before any unfriend.
- **Tidy up** closes empty DMs, quiet DMs and DMs with deleted accounts, leaves group chats (you tick each one), cancels or declines friend requests, clears message requests and marks every DM read. Nothing in Tidy up deletes messages.
- **History** keeps every run and dry run: what was picked, what was verified and why it ended. Undo where Discord allows: unblock, unignore and reopen a DM. Export it as JSON or CSV.
- **Settings:** speed (Careful or Normal), starred people and chats that no tool ever touches, defaults, theme, notifications, the keyboard shortcut and a rolling auto-clean that keeps only your last few days in the chats you choose.

Nothing runs until you press **Delete** (or the button in People or Tidy up) and confirm. Pause, Skip and Stop stay available during a run. Every chat is searched again after it is cleaned, and it only counts as **Verified** when none of your messages are left. When Discord asks for a captcha, the run pauses for you to finish it by hand; the toolbox never solves captchas.

## How long it takes, from a real run

One real account, December 2026, at the **Careful** speed. The job: delete every message of mine in chats with people who are not my friends.

| | |
| --- | --- |
| Chats with people who are not friends | 64 (39 not friends, 23 blocked, 1 deleted account, 1 pending request) |
| Dry run for those 64 chats | about 7 minutes |
| My messages the dry run found | 372, in 52 of the 64 chats |
| Deleted and verified | **364** |
| Left behind | 8 Discord system messages, like call notices, which nobody can delete |
| Failed | 0 |
| The whole run | **about 40 minutes** |

Other times from the same account:

- Counting starts at once and fills in as you look. Checking 206 friends for closed DMs took about 6 minutes in the background.
- Discord answers a search about every 7½ seconds. **Find every chat I wrote in** searches everything you ever sent in DMs: for about 43,000 messages (1,728 pages) that is about 3½ hours.

**Plan on about 20 seconds per chat plus about 3 seconds per message.** Each chat is searched before and after it is cleaned, so many small chats take longer per message than one big one. 10 chats with 50 of your messages take about 6 minutes; one chat with 1,000 messages takes about 50.

## The risk

- **Deleted messages can't be recovered,** by you or by Discord. Deleting is the same as unsending: your messages go for both of you, theirs stay.
- **Discord's terms don't allow automating user accounts.** Using this tool puts your account at risk.
- It keeps to Discord's pace and stops for captchas, but it can't remove that risk. It never tries to hide what it is.

## Data and permissions

Discord Toolbox runs only in your browser. Your sign-in is read from the Discord page when needed, kept in memory and sent nowhere but Discord. It is never stored or logged. There are no analytics and no remote service. Settings, stars, History and the friend-list backup stay in Tampermonkey's storage on your computer. Read [Security](SECURITY.md) for reporting a problem privately.

## Remove it

Open the Tampermonkey dashboard and delete **Discord Toolbox**. Its settings and History go with it.

## Develop locally

Requirements: Git and Node.js 24.

```sh
corepack enable
pnpm install --frozen-lockfile
npm test
```

Useful checks:

```sh
npm run qa:walk
npm run qa:panel:check
npm run build:local
```

`qa:walk` clicks every control in every tab on a fake Discord. `qa:panel:check` compares screenshots in light and dark. `build:local` makes a copy that updates itself from this computer, as [Installation](INSTALLATION.md) explains.

## Licence

MIT. See [LICENSE](LICENSE).

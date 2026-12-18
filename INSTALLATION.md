# Installation

Discord Toolbox is a Tampermonkey userscript. It runs in Discord in a desktop browser: discord.com, ptb.discord.com and canary.discord.com. It does not run in the Discord desktop app or in mobile browsers.

## Install

1. Install the Tampermonkey extension for your browser from [tampermonkey.net](https://www.tampermonkey.net/).
   - In Chrome and Edge, allow user scripts if the browser asks: open the extension's details and turn on **Allow user scripts**.
2. Open the latest [discord-toolbox.user.js](https://github.com/cel3bi/Discord-Toolbox/releases/latest/download/discord-toolbox.user.js).
3. Tampermonkey shows the script and the sites it runs on. Click **Install**.
4. Reload any open Discord tab. A DT button appears at the bottom right.
5. The first time, the panel explains the risk. Read it and choose **I understand**.

## Updates

- Tampermonkey checks the release for updates on its usual schedule. To check now, open Tampermonkey's dashboard and choose **Check for userscript updates**.
- After an update, reload every open Discord tab. An old tab keeps running the old version until it reloads.

### A local build that updates itself (for development)

1. Run `npm run build:local` and `npm run qa:serve`.
2. Install once from `http://127.0.0.1:4317/dist/local/discord-toolbox.user.js`.

Its version carries a build stamp, such as `1.0.0.202612181747`, and its update address is that local server. From then on, Tampermonkey's update check picks up each new `npm run build:local` while the server runs, with no reinstall.

- The update address is on this computer only. Anything serving port 4317 could hand Tampermonkey a script, so run the QA server only from this repository.
- To go back to release builds, install the release file. Remove the local one first if Tampermonkey says the release is older.

## Check the download

Each release has a `SHA256SUMS.txt`. To check the script you downloaded:

```bash
sha256sum discord-toolbox.user.js
```

Compare the result with the line for `discord-toolbox.user.js` in `SHA256SUMS.txt`.

## Remove

- Open Tampermonkey's dashboard and delete **Discord Toolbox**.
- Your whitelist, History and settings live in Tampermonkey's storage for this script. They go with it.

## If something is wrong

| What you see | What to do |
| --- | --- |
| No DT button | Check that Tampermonkey is on and the script is enabled for discord.com, then reload Discord. |
| "Not signed in" | Sign in to Discord in this tab and reload the page. |
| "Discord asked for a captcha" | In Discord, delete one of your messages by hand and finish the captcha it shows, then press **Resume**. The toolbox never solves captchas. |
| "Discord asked to slow down" | Nothing to do. The run waits the time Discord gives and continues. |
| A run was interrupted | After a reload, DM Cleaner offers to review the rest. Nothing runs on its own. |

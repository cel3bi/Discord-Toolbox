# Product

<!-- impeccable:product-schema 1 -->

Written from the owner's brief, which serves as the interview answers. Facts marked *(inferred)* are readings of the brief that the owner has not confirmed separately.

## Platform

web

## Stack

A single Tampermonkey userscript. It is plain JavaScript with no framework and no runtime dependencies. Its ES modules are bundled into one classic script, and the panel lives in a shadow DOM on discord.com, ptb.discord.com and canary.discord.com. There is no server, extension or desktop app in v1.

## Users

- **Who:** Discord users who want their own DM history gone, or trimmed, across many conversations at once.
- **What they want done:** to delete their messages in the chats they pick, then close, unfriend, block, ignore or leave per person, with a whitelist protecting the people who matter.
- **Where:** sitting at Discord in a desktop browser. Many use Discord's dark theme. *(inferred)*
- **The first user** is the owner, who also publishes it for others.

## Product Purpose

- **What it does:** cleans up the user's own Discord DMs. Delete shows what goes and asks once, then runs; a dry run is there for an exact count first.
- **What success means:**
  - the user can see exactly what will go;
  - they choose it deliberately;
  - they can pause or stop at any time;
  - they trust the per-conversation result, because each delete is verified.
- **What does not count as success:** a running counter.

## Positioning

- It uses Discord's own web requests, not UI clicking. That makes it fast, and it holds up when Discord moves a button.
- It finds closed DMs without reopening them.
- It never runs an after-action on a partial wipe.
- Every run asks once, in a confirm that freezes it (owner, 2026-12-18: streamlined like Insta Toolbox; no typed phrase). The dry run is optional.
- It is a sibling of Insta Toolbox by the same author.

## Operating Context

- **Where it runs:** inside Discord in the browser, beside Discord's own interface.
- **Run length:** a run may take minutes to hours, because Discord limits deletes per chat. The user often leaves it running in a tab, so progress shows in the tab title and a Tampermonkey notification arrives at the end.
- **What it needs:**
  - It reads the signed-in session's authorization from the page and keeps it in memory only.
  - It stores the whitelist, checkpoints, History and settings in Tampermonkey storage.
- **Data package:** the user may import their Discord data package locally to find old chats. Only its channel index is read.

## Capabilities and Constraints

- **Tools,** one top tab each: DM Cleaner (the lead), People, Tidy up, History and Settings. A first-run screen comes before them.
- **Words to keep:**
  - "dry run", "review", "whitelist" (starred people);
  - the after-actions: "close", "unfriend", "block", "ignore", "mute", "leave";
  - speed: "Careful" and "Normal".
- **Hard constraints:**
  - Only the user's own messages are deleted.
  - No captcha solving and no detection evasion.
  - Stored state never restores permission.
  - Nothing leaves the browser.
- **Out of scope:** it does not work in the Discord desktop app.
- **Version:** 1.0.0. "Server messages" is a later tool, and only if the owner asks for it.

## Brand Commitments

- **Same family as Insta Toolbox:**
  - the toolbox shell with a launcher and top tabs;
  - 44 px controls;
  - light and dark;
  - keyboard and screen reader support;
  - the "created by @cel3bi" credit;
  - the pixel-block icon style, with a "DT" mark.
- **Its own accent.** It should sit calmly on Discord's dark and light themes without imitating Discord's own UI.
- **Voice:** plain words, no filler, no emoji confetti, no generic AI look. The owner hates slop.
- **Risk disclosure:** the risk is stated plainly. Deleted messages can't be recovered. Automating a user account breaks Discord's terms and risks the account.

## Evidence on Hand

- The API facts are in `docs/DISCORD_API_NOTES.md`.
- Every screenshot and demo uses synthetic fixture data (`src/fake/fixtures.js`). Real account data, usernames and IDs never appear in the repository or in screenshots.
- There are no testimonials, user counts or claims, and none may be invented.

## Product Principles

1. **Show exactly what will happen before it happens.** One confirm with the chats, what goes, the after-actions and the account; an optional dry run for exact counts.
2. **Verified or not done.** A count is never proof. Uncertain stays uncertain.
3. **The user is in control throughout.** Pause, resume, skip and stop always work. Captchas and verification go back to the user.
4. **The tool disappears into the task.** Familiar controls and calm presence beside Discord's own UI.
5. **Nothing leaves the browser.** The token stays in memory, and History never stores message text.

## Accessibility & Inclusion

- Keyboard operable throughout, with visible focus.
- Screen-reader announcements for major state changes only.
- Targets of 44 px or more.
- Readable at 320 CSS px wide and at 200% zoom, in light and dark.
- Reduced motion and forced colors respected. *(inferred from the Insta Toolbox standard)*

---
version: 1
slug: "src-ui-shell-js"
primary_target: "src/ui/shell.js"
related_targets: []
---

# Discord Toolbox panel

## Scope and mode

- **Scope:** the floating toolbox panel the userscript mounts on discord.com. It covers the launcher, the shell, the five tool tabs, the first-run screen, the review dialog and the run view.
- **Mode:** Operate.

## Audience and task

- **The person:** someone cleaning up their own Discord DMs.
- **Their task:** find chats, pick them, choose what goes and what happens after, review, run, and trust the result.
- **The content:** synthetic fixture data in QA, and the user's own account in real use.
- **Constraints:**
  - It sits beside Discord's own UI without imitating it.
  - It works in light and dark, with a keyboard and a screen reader.
  - Controls are at least 44 px.
  - It holds up at 320 px wide and at 200% zoom.

## Direction contract

THESIS: A careful instrument docked beside Discord. What will go is shown before it happens and verified as it happens. It refuses the category default: a dark "nuke" console with one red Delete All button and a scrolling log.

OWN-WORLD:
- Graphite neutrals tuned away from Discord's blue greys:
  - dark: ground #17191c, raised #1f2226, lines #30343a;
  - light: ground #fbfbfa, raised #ffffff, lines #dcdfe2.
- One teal accent (#0d7480 light, #52c2cb dark) for selection, primary actions and focus.
- State colours only where they mean something: red to delete, amber for waiting, green for verified, violet for uncertain.
- System UI type with tabular numerals, 8 px controls, 1 px lines, and the pixel-block DT mark.

STORY:
1. The user finds their chats and sees how many of their own messages each one holds.
2. They pick, star and filter.
3. They choose what goes and what happens after.
4. They press Delete and confirm once in a sheet that lists the chats, what goes, what happens after and the account. A dry run is there for an exact count first.
5. They follow progress per chat, with pause, skip and stop to hand, and get a verified summary.

FIRST VIEWPORT:
- **Placement:** docked top right below Discord's title bar, 420 px wide.
- **Header:** the DT mark, "Discord Toolbox" and the signed-in account, with collapse. Settings is its own tab.
- **Tabs:** DM Cleaner, People, Tidy up, History, Settings.
- **DM Cleaner opens on its chat list:**
  - a search field, then a Show row: All, Friends, Not friends, Groups, with counts;
  - one quiet row of text toggles (Filters, Presets, Find older), each opening one panel at a time. Presets are one-click combos such as "Not my friends: wipe, then block" and its opposite;
  - a counting progress bar, shown only while counting;
  - the select bar: one box lined up with the rows' boxes that ticks or clears every chat shown, and "N ticked · M not shown";
  - rows with an avatar, name, status, my message count, first to last date and a star. A click anywhere on a row ticks it, and rows never move while counting runs.
- **Sticky action bar:** Delete and Then selects, one line on what happens to each kind, Options and Dry run as quiet buttons, and "Delete in N chats" as the danger action. (Owner feedback 2026-12-18: the four-step wizard was hard to navigate and read as generated, so the everyday path is one screen; later the same day: "why is it dry running and not actually deleting", so Delete asks once and runs, like Insta Toolbox, and spacing was tightened.)

FORM:
- An Operate shell pinned by the brief: the Insta Toolbox family shell with top tabs.
- **Signature move:** the wipe drawn as a pixel strip.
  - Each chat's own messages are a row of blocks that clear as deletes are verified.
  - A failure fills red and an uncertain result fills violet, echoing the pixel-block mark.
  - The same strip previews the scope in the review.
- seed: none (pinned). "Same family as Insta Toolbox: the toolbox shell and top tabs; 44 px controls; light and dark; works with a keyboard and a screen reader; the "created by @cel3bi" credit; the pixel-block icon style, with a "DT" mark. Its own accent. It should sit calmly on Discord's dark and light themes without imitating Discord's own UI."

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Memorable moment

The pixel strip clearing, block by block, as deletes verify.

## Unresolved

- The owner has not separately confirmed the accent hue. It is chosen to avoid Discord's blurple, its status colours and Insta Toolbox's rose.

# Changelog

## 1.0.0 (unreleased)

The first version.

- **DM Cleaner:**
  - finds open DMs, closed DMs with friends, blocked people and requests, and every chat you wrote in, without reopening anything;
  - counts your messages per chat, from the start, beside the search for closed chats;
  - one screen: Show (all, friends, not friends, groups), tick the chats, Delete and Then, then Delete;
  - filters, a whitelist and presets;
  - what goes: dates, keep last N, older than N days, kinds of message, skip pinned, reactions, unpin, save a copy first, thorough;
  - after-actions with per-chat overrides;
  - Delete asks once, like Insta Toolbox, then runs: no typed phrase, and the confirm button waits a moment, so a double click can't start a run; chats not counted yet are counted as it goes;
  - an optional dry run that counts exactly what would go, and can start the run;
  - ticking a chat's box shows the tick; starring or unstarring never ticks a chat or a person, and starred people drop out of the selection;
  - Skip chat moves on to the next chat instead of ending the run;
  - Options opens before any chat is ticked; Discord's short slow-downs show in the progress line, so the list and the run never jump;
  - verified deletes, pause, resume, skip and stop, checkpoints, and a summary.
- **People:** friends, requests, blocked and ignored, with bulk actions that ask once, presets and a friend-list backup before unfriending.
- **Tidy up:** close, leave, clear requests and mark read, without deleting anything. Leaving group chats starts with none ticked.
- **History:** every run and dry run, undo where Discord allows, and JSON or CSV export.
- **Settings:** speed, starred people and chats, defaults, theme, notifications, keyboard shortcut and rolling auto-clean.
- **Panel:**
  - follows Discord's design system: Discord's own colours, type, radii and controls, read live from Discord's theme when the panel follows it, with Blurple as the accent;
  - roomier: 460 px wide by default, rounded list rows without separators, pill tabs like Discord's;
  - move it by the header or a move handle, with the mouse or the arrow keys; it snaps to edges and never runs off the screen;
  - resize it from either bottom corner, and double-click the header to dock it again;
  - Customize: theme, accent, density, opacity and blur, size presets and launcher size.

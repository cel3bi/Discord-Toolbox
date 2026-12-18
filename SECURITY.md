# Security

## The sign-in token

Discord Toolbox needs the signed-in session's authorization to send Discord's own requests.

- **Where it comes from.**
  - It is read from Discord's own token module in the page (its `getToken()`), at the moment a request needs it.
  - Discord's stored copy is the fallback. It is read through a hidden same-origin frame, because Discord hides it from storage while it detects devtools.
  - The toolbox never asks you to paste a token. If anything ever asks you to paste your Discord token, it is a scam.
- **Where it lives.** In memory only, inside the script. It is never written to Tampermonkey storage, the History log, checkpoints, exports, backups or reports.
- **Where it goes.** Only to Discord's own API on the same origin (`/api/v9/...`), in the `Authorization` header.
  - Requests carry `Authorization`, plus `Content-Type` when they have a body, and nothing else.
  - The toolbox does not copy Discord's client headers.
- **Errors.** Error text is scrubbed of anything token-shaped before it is shown or logged.

## What it can and can't do

- It only deletes messages whose author is the signed-in account, and checks that before every delete.
- Every change needs one confirm in the panel, which freezes the account, the chats, the scope and the after-actions. Stored state never restores permission: a run interrupted by a reload comes back paused and asks again before it continues.
- It reads the account ID before the review, before each chat, every 50 writes and before after-actions. If the account changes or signs out, the run stops.
- It never solves or skips captchas and never tries to hide what it is.
- It has no server and sends no data anywhere except Discord. The optional data package import is read on your computer; only its chat list is read.

## Storage

Tampermonkey storage holds the following, per Discord account where it applies:

- settings and the whitelist;
- the History log (counts, chat names and IDs, never message text);
- run checkpoints (counts and IDs);
- friend-list backups (user IDs and names);
- rolling auto-clean choices.

Clear History in the panel, or remove the script, to delete them.

## Reporting a problem

Open a private security advisory on [GitHub](https://github.com/cel3bi/Discord-Toolbox/security/advisories/new), or contact [cel3bi.com/contact](https://cel3bi.com/contact/). Please don't include tokens, real usernames or message text.

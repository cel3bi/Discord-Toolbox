# Discord API notes (M0)

Checked on 2026-12-17 against the live web client: discord.com, stable channel, API v9, web bundle `web.2855cc471b54d119.js`.

Everything here was read-only on the owner's account. No message, relationship, note or setting was changed. Numbers from that account stay out of this file.

## How it was checked

- **Live:** Chrome, signed in to the owner's account. Read-only requests were sent from the page and the replies checked. The client's own requests (method and URL) were watched while using read-only parts of the UI.
- **Client code:** Discord's route table (922 routes) and the places in the client's JavaScript that call them. That gives the method, body and query for actions that can't be tried on a real account.

Each fact carries one label:

| Label | Meaning |
| --- | --- |
| **Live** | Sent from the page on the real account; the reply was checked. |
| **Seen** | The live client was seen sending exactly this. |
| **Code** | Read from the client's code. It must be confirmed on the test account in M4 before the tool relies on it. |

## The short version

1. **Closed DMs don't need reopening.** Two read-only requests find them, and every read on a closed DM leaves it closed:
   - `GET /users/@me/dms/{userId}` returns the DM channel for any friend, blocked user or request.
   - A DM-wide search for your own messages returns every chat you wrote in, open or closed, group DMs included.
   - Importing the data package becomes optional. It adds nothing for deleting, because a chat where you never wrote has nothing of yours to delete.
2. **There are no rate-limit headers on the web.** Replies carry no `X-RateLimit-*` headers, so the pacer can't read a budget. It has to pace itself and react to 429 replies.
3. **Search pages at most 25 messages, and the offset stops at 9,975.** Page by `max_id` instead of offset. A DM-wide search pages with a cursor and has no offset cap.
4. **Search hits don't include reactions.** Removing your reactions needs a walk through the chat's history.
5. **Viewing a chat in Discord marks it read.** The "Watch it" view will do that. The tool's own reads never do.
6. **The sign-in** comes from Discord's own token module, found by shape across its chained webpack runtimes, with `localStorage` as a fallback. Discord hides the stored copy while it detects devtools (see Sign-in).

## Sign-in

**Correction from the live install (2026-12-17):** reading `localStorage.token` is not reliable. M0 found the token there by timing luck.

- **Discord hides it.** Discord's token module (`getToken`, `hideToken`, `showToken`) removes `token` from localStorage whenever its devtools detector thinks devtools are open. Browser automation with a debugger attached counts. It writes the token back only on a trusted `beforeunload` (`e.isTrusted && showToken()`).
- **What that did during testing.**
  - An automated tab that reloaded while the token was hidden landed on Discord's login page.
  - The account and other tabs were fine. The token stays in each tab's memory and returns to storage on that tab's next real unload.
- **What the tool does now.**
  1. **Primary: Discord's token module.**
     - Four webpack runtimes chain on `webpackChunkdiscord_app`. The first one holds the full module cache (about 14,000 modules).
     - The tool pushes one probe chunk, which every runtime runs, and removes it again.
     - In the caches, it finds the already-loaded exports object that has `getToken`, `hideToken` and `showToken`, and calls `getToken()`. It never re-instantiates a module and never matches on build-specific IDs. **Live**: it works under Tampermonkey with `@sandbox JavaScript` and `unsafeWindow`.
  2. **Fallback: `localStorage.token`** through a hidden same-origin `iframe`, which works when the token isn't hidden. **Live** in M0.
  3. **Neither works:** the panel says the user isn't signed in.
- **Never:** asking the user to paste a token, or calling `showToken`/`hideToken`.

| Way | Result |
| --- | --- |
| Token module through the chained webpack runtimes | Works. It returned a 70-character token on the live client; only the length was checked. **Live** |
| `localStorage.token` through a hidden `iframe` | Works only while Discord isn't hiding it. **Live** |
| A synthetic `beforeunload` to make Discord write it back | No effect: Discord checks `isTrusted`. **Live** |
| Wrapping `fetch` or `XMLHttpRequest` after load | Saw nothing; the client keeps its own references. |

**Headers:**
- The client adds these to its own requests: `Authorization`, `X-Super-Properties`, `X-Fingerprint`, `X-Installation-ID`, `X-Discord-Locale`, `X-Discord-Timezone`, `X-Debug-Options`, `X-Context-Properties` (when the call passes a context), and `X-Captcha-*` on a captcha retry. **Code**
- The tool sends `Authorization` and, for bodies, `Content-Type: application/json`, and nothing else.
- Copying the client's identity headers would be imitating the client to hide the tool, which the brief rules out.

## Identity

- `GET /users/@me` returns `id`, `username`, `global_name`, `email`, `verified`, `mfa_enabled` and more. **Live**
- Read it before the review and before every change. If the ID differs from the frozen one, stop.

## Finding conversations

### Open DMs and group DMs

- `GET /users/@me/channels` returns an array. **Live**
  - `type`: `1` is a DM, `3` is a group DM.
  - Keys: `id`, `type`, `last_message_id`, `recipients[]`, `name`, `icon`, `owner_id`, `flags`, `recipient_flags`, `last_pin_timestamp`, `blocked_user_warning_dismissed`.
  - Recipient keys: `id`, `username`, `global_name`, `avatar`, `bot`, `system`, `discriminator`, `public_flags`, and others.
- A deleted account shows as a recipient whose `username` starts with `deleted_user_`. **Live**
- The client doesn't call this on load. It gets the same list from the gateway. The REST call answers with the same open list. **Live**
- "Last DM date" comes free: `last_message_id` is a snowflake, and its timestamp is `(id >> 22) + 1420070400000` ms.

### Closed DMs

1. **Friends, blocked users and requests:** `GET /users/@me/dms/{userId}`. **Live**
   - It returns the DM channel: `id`, `type: 1`, `last_message_id`, `recipients`, `flags`.
   - The client uses it to look up a DM by user (`getDMChannel`).
   - It was tried on four friends with closed DMs. The open DM list was the same length before and after.
   - One answer had no `last_message_id`, so it was never messaged or is empty. Nothing visible changed.
2. **Anyone you wrote to:** the DM-wide search (see below), filtered to your own author ID. **Live**
   - It returns your messages from every DM and group DM, open or closed, along with the channel objects.
   - Pages from before 2022 and before 2024 returned channels that are not in the open list.
3. **Reads on a closed DM work and leave it closed:** `GET /channels/{id}`, the history and the channel search. **Live**
4. **Reopening:** `POST /users/@me/channels` with `{"recipients":["<userId>"]}` is how the client opens a DM (`ensurePrivateChannel`). **Code**
   - The tool needs it only for History's "reopen a closed DM" undo.
   - M4 must confirm on the test account that the other person sees nothing.

So "Finding changes nothing" holds: no reopening and no acks.

### Data package

- There's no package on this PC, and `GET /users/@me/harvest` answers 204, which means none has been requested. **Live**
- Requesting one is the user's choice, and it takes days.
- Layout, from public descriptions (not checked against a real package):
  - `Messages/index.json` maps channel IDs to names.
  - Each chat has a folder, `c<channelId>/` (newer) or `<channelId>/` (older).
  - Each folder holds `channel.json` (`id`, `type`, `recipients`) and `messages.json` (newer) or `messages.csv` (older).
  - Older packages use a lower-case `messages/`.
- The importer reads only `index.json` and each `channel.json`, and accepts both forms of every name. Before M4, check it against a real package from the test account.

## Counting your messages

### In one chat

- The live client sent this for a "from: me" search in a DM: **Seen**

  ```
  GET /channels/{channelId}/messages/search?author_id={me}&sort_by=timestamp&sort_order=desc&offset=0
  ```

- The reply has `total_results`, `messages`, `channels`, `analytics_id` and `doing_deep_historical_index`. **Live**
  - `messages` is an array of one-message arrays.
  - Each hit carries `hit: true`.
  - Hits have no `reactions` key.
- `limit` is at most 25; above that, the reply is 400 `NUMBER_TYPE_MAX`. **Live**
- `offset` is at most 9,975; above that, the reply is 400. **Live**
- `max_id` and `min_id` are accepted. **Live**
- **Paging:** sort descending, then ask again with `max_id` set to the oldest ID on the page, and drop repeats. No offset is needed.
- **Not indexed yet:** **Code** (`SearchFetcher`)
  - A 202 reply means the index isn't ready.
  - The client waits `Retry-After` seconds, or 5 s if that's missing or 0, and retries. It gives up after 5 tries.
  - The tool does the same, but tells the user and keeps the chat in the list as "counting later".
  - Every search in this spike answered 200.
- **Accuracy:** in one checked DM, search found 3 of your messages and the history held exactly 3. **Live**
  - Search is still documented to miss messages, so Thorough mode ends with a history walk.

### Across all DMs

- The client sends this for a DM-wide search: **Code** (`SEARCH_TABS_DMS`; request built by `SearchFetchManager`)

  ```
  POST /users/@me/messages/search/tabs
  {"tabs":{"messages":{"sort_by":"timestamp","sort_order":"desc","author_id":["<me>"],"limit":25}},
   "track_exact_total_hits":true}
  ```

- The reply holds `tabs.messages`, with `total_results`, `messages`, `channels`, `cursor` (`{timestamp, type}`) and `time_spent_ms`. It also has `analytics_id` and `doing_deep_historical_index`. **Live**
- Page by sending the cursor back as `"cursor"` in the tab. `limit` is at most 25. **Live**
- Other tabs the client uses: **Code**
  - `media`: has `image` or `video`.
  - `files`: has `file`.
  - `links`: has `link`.
  - `pins`: `pinned: true`.
  - These give the "only attachments, images, files or links" filters for free.
- **`channel_ids` filtering:**
  - At the top level, `channel_ids` narrows the search to the listed chats, and the count matched the per-chat search for an open DM. **Live**
  - For a closed DM it was ignored, and the reply gave a near all-DM total. **Live**, one sample.
  - So per-chat counts use the per-chat search above, never this one.

### "Only I talked"

- Search the chat with `author_id={them}`. A `total_results` of 0 means they never wrote there. It's one extra request per chat.

### History walk (Thorough, reactions, export)

- `GET /channels/{id}/messages?limit=100&before={messageId}` returns messages newest first, and an empty array at the start of the chat. **Live**
- The client asks for 14 to 50 at a time when you view a chat. **Seen**
- Message keys:
  - `id`, `type`, `author`, `content`, `attachments`, `embeds`, `components`, `sticker_items`;
  - `mentions`, `mention_roles`, `mention_everyone`;
  - `pinned`, `reactions`, `timestamp`, `edited_timestamp`, `flags`, `tts`.
  - **Live**
- `reactions[]` carries `me` and `me_burst`, so the walk finds your reactions on their messages. **Live**
- One DM held a message of type `67`, which this spike doesn't know. The rule stays the same: delete only when the author is you, and count Discord's refusal as skipped.

## Deleting

- **Request:** `DELETE /channels/{channelId}/messages/{messageId}`. **Code** (`deleteMessage`)
- **Before each delete:** check that `author.id` is you.
- **Reply codes,** from the client's error table:

| Reply | Meaning | Counted as |
| --- | --- | --- |
| 204 | Deleted. | deleted |
| 404, code `10008` Unknown Message | Already gone. | already gone |
| 400, code `50021` | System message (call, join). | skipped |
| 403, code `50003` | Action not allowed in a DM. | failed |
| 403, code `50013` | Missing permissions. | failed |
| 404, code `10003` | Unknown channel. | failed; the chat is skipped |
| 401, code `0` or `40001` | Signed out. | the run stops |
| 403, code `40002` | Email verification required. | the run pauses |
| 400 with `captcha_key` | Captcha required. | the run pauses |
| 429 | Rate limited. | wait, then retry |
| anything else | Unknown. | uncertain, never done |

The code numbers and names come from the client's error table. The HTTP status beside each is the one Discord usually pairs with it; M4 confirms them. The engine decides by the code, not the status.

## Reactions

- **Remove yours:** **Code** (`removeReaction`, `useTypeEndpoint: true`)

  ```
  DELETE /channels/{c}/messages/{m}/reactions/{emoji}/{type}/@me?location=Message&burst={true|false}
  ```

  - `emoji` is the URL-encoded character, or `name:id` for a custom emoji.
  - `type` is `0` for a normal reaction and `1` for a burst (super) reaction.

## Pins

- **List:** `GET /channels/{c}/messages/pins?limit=…&before=<ISO time>` returns `{items:[{pinned_at, message}], has_more}`. **Live**
  - The old `GET /channels/{c}/pins` still answers, with a plain array. **Live**
- **Unpin:** `DELETE /channels/{c}/messages/pins/{m}`. **Code** (`unpinMessage`)
- **Skip pinned:** read `message.pinned`. **Live**

## After-actions

| Action | Request | Label |
| --- | --- | --- |
| Close a DM | `DELETE /channels/{id}?silent=false` | **Code** (`closePrivateChannel`) |
| Leave a group, silently | `DELETE /channels/{id}?silent=true`. The client sends `true` for the "silent" option of `/leave`. | **Code** |
| Leave several groups | `POST /users/@me/channels/bulk-leave` `{"channel_ids":[…]}` | **Code** |
| Unfriend | `DELETE /users/@me/relationships/{userId}` | **Code** (`removeRelationship`) |
| Block | `PUT /users/@me/relationships/{userId}` `{"type":2}` | **Code** (`addRelationship`) |
| Unblock | `DELETE /users/@me/relationships/{userId}` | **Code** (`unblockUser`) |
| Ignore | `PUT /users/@me/relationships/{userId}/ignore` (no body) | **Code** (`ignoreUser`) |
| Unignore | `DELETE /users/@me/relationships/{userId}/ignore` | **Code** (`unignoreUser`) |
| Remove a friend nickname | `PATCH /users/@me/relationships/{userId}` `{"nickname":null}` | **Code** (`updateRelationship`) |
| Clear a note | `PUT /users/@me/notes/{userId}` `{"note":""}`: the route is from the table; capture the exact body in M4 | **Code** (route only) |
| Mute a DM | `PATCH /users/@me/guilds/@me/settings` with `channel_overrides`: the route is from the client; capture the exact body in M4 | **Code** (route only) |

- Ignore exists in this build. Ignored people carry `user_ignored: true` in the relationships list.
- Closing a DM only hides it on your side. Leaving a group without `silent` posts "left the group" for the others.

## Notes

- **All notes:** `GET /users/@me/notes` returns `{ "<userId>": "<text>", … }`. **Live**
- **One note:** `GET /users/@me/notes/{userId}` returns `{note, note_user_id, user_id}`, or 404 `10013` when there's none. **Live**
- **Which to trust:** a relationship object can carry a `note` field, but in the one case seen it didn't match the notes list. Use `/users/@me/notes`.

## Relationships (People)

- `GET /users/@me/relationships` returns `[{id, type, user, nickname, since, is_spam_request, user_ignored, note?}]`. **Live**
- `type`: **Code** (enum)
  - `1` friend;
  - `2` blocked;
  - `3` incoming request;
  - `4` outgoing request;
  - `5` implicit;
  - `6` suggestion.
- **Cancel outgoing or decline incoming:** `DELETE /users/@me/relationships/{userId}`. **Code**
- **Clear all pending at once:** `DELETE /users/@me/relationships?relationship_type=…`. **Code** (`clearPendingRelationships`)
- **Mutual servers:** `GET /users/{id}/profile?with_mutual_guilds=true&with_mutual_friends=false&with_mutual_friends_count=false`. **Seen**
  - That's one request per person, so the column loads on demand only.

## Message requests

- The client gets the list from the gateway. None were open on the account.
- **Accept:** `PUT /channels/{id}/recipients/@me` `{"consent_status":<ACCEPTED>}`. **Code**
- **Reject one:** `DELETE /channels/{id}/recipients/@me`. **Code**
- **Reject many:** `PUT /channels/recipients/@me/batch-reject` `{"channel_ids":[…]}`. **Code**
- **Extra details:** `GET /users/@me/message-requests/supplemental-data?channel_ids=…`, 25 at a time. **Code**
- Tidy up uses the batch reject. The `consent_status` numbers still need reading in M4.

## Marking read

- **One chat:** `POST /channels/{c}/messages/{m}/ack` `{"token":…, "last_viewed":…, "flags":…}`. **Seen**: the client sent it when an already-read DM was opened.
- **Many chats:** `POST /read-states/ack-bulk` `{"read_states":[…]}`, at most 100 per call, 1 s apart. **Code**
- The tool's reads never ack. Only Tidy up's "Mark all DMs read" does, and the "Watch it" view acks because it opens the chat in Discord.

## Rate limits, captchas and sign-out

- **Live (installed userscript):** `GET /users/@me/dms/{userId}` answered 429 after a short burst at 800 ms spacing. The pacer backed off to about 2 s per lookup and finished without errors.

- **No budget headers:** history and search replies carry no `X-RateLimit-*` headers. Their headers are Cloudflare's, plus `x-discord-features`. **Live**
- **What a 429 holds:**
  - a JSON body `{message, retry_after, global}`, where `retry_after` is in seconds and may be a fraction;
  - a `Retry-After` header;
  - **Code** (the client reads `body.retry_after`).
- **What was seen:** about 45 reads at 0.4 to 1.5 s apart, with no 429. Delete limits can't be measured read-only.
- **Pacer plan:**
  - Careful by default.
  - On a 429, wait `retry_after` plus a margin, then slow the pace for that chat.
  - If `global` is true, pause everything.
  - Measure real delete numbers on the test account in M4 and set Careful and Normal from them.
- **Captcha:**
  - A 400 reply whose body has `captcha_key` and `captcha_sitekey` (with `captcha_service`, `captcha_rqdata`, `captcha_rqtoken` and `captcha_session_id`). **Code**
  - The client shows a captcha and retries with `X-Captcha-Key`.
  - The tool pauses and asks the user to do the step in Discord. It never solves or skips a captcha.
- **Sign-out:** a 401 stops the run. 40002 and other verification codes pause it, with "verify your account in Discord".

## Still to confirm on the test account (M4)

- The replies to delete, close, leave (silent or not), unfriend, block, unblock, ignore and unignore.
- The real delete rate limits, per chat and overall.
- The bodies for clearing a note and muting a DM, and the `consent_status` numbers.
- That reopening a DM sends the other person nothing.
- Removing a reaction, with the type path.
- The data package layout, from a real package.

## What the spike changed on the owner's account

- One DM was opened in the UI to watch the search request. The client sent its ack, but the newest message there was the owner's own, so no unread message was marked read.
- Discord's local search history now lists a "from:" search.
- Nothing else changed.

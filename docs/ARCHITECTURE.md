# Architecture

Discord Toolbox is one Tampermonkey userscript. The engine is a set of small ES modules under `src/engine/`. Each one is pure and tested with `node:test`. The build wraps them into one classic script, the same way Insta Toolbox does.

## Modules

| Module | Job | Talks to the network? |
| --- | --- | --- |
| `discord-client.js` | Every Discord request, and turning each reply into one outcome (`ok`, `rate-limited`, `captcha`, `signed-out`, `unknown-message`, …). Sends `Authorization` and `Content-Type` only. A read-only client refuses every write. | **Yes**, and it's the only one that does |
| `pacer.js` | Spacing between requests: Careful or Normal. Slows down on 429 and recovers slowly. Gives ETAs. | No |
| `requests.js` | Runs one request under the pacer: honours `retry_after`, waits for the search index, retries network errors twice. | No (it calls the client) |
| `discovery.js` | Finds conversations: open DMs, closed DMs with people (`/users/@me/dms/{id}`), every chat the user wrote in (the DM-wide search) and data-package channels. Counts the user's messages. Reads only. | Through the client |
| `planner.js` | The dry run: what a run would delete, keep and un-react, per chat, plus the time estimate. Reads only. | Through the client |
| `review.js` | Freezes a plan into a review. Works out the typed confirmation and turns a review into a one-time, in-memory grant. | No |
| `run-controller.js` | Runs a review. Deletes only the user's own in-scope messages, verifies each reply, runs after-actions only after a verified wipe, pauses on captchas and stops on sign-out or an account change. | Through the client |
| `checkpoint-store.js` | Saves progress after each batch. A restored run comes back paused and needs a new review. | No (Tampermonkey storage) |
| `history-log.js` | Run records and friend-list backups, with JSON and CSV export. Never stores message text. | No |
| `whitelist.js` | Starred people and groups, per account. | No |
| `filters.js` | Conversation filters and the message scope. | No |
| `conversations.js` | Turns Discord channels and relationships into rows. | No |
| `data-package.js` | Reads `messages/index.json` and each `channel.json` from a data package zip, locally. | No |
| `exporter.js` | "Save a copy first": a whole chat as JSON and readable HTML. | Through the client |

`src/fake/` holds the fake Discord API and its fixture account. Tests and the panel QA use them; they are never part of the userscript.

## Rules the code keeps

- **Writes need a review.**
  - A write-capable client is created only for a run.
  - `createRunController` refuses to start without a grant that matches the review.
  - Grants are never stored.
- **Own messages only.** The controller checks `author.id` against the signed-in account before every delete.
- **Every delete is verified.**
  - `204` counts as deleted, and `10008 Unknown Message` as already gone.
  - Anything else counts as failed or uncertain, never done.
- **After-actions wait for a verified wipe.** They run only when every in-scope message found was deleted and a re-check found nothing new. The exception is when the review allows them after a partial wipe.
- **No captcha solving and no hiding.**
  - A captcha or verification request pauses the run until the user deals with it in Discord.
  - Requests carry no copied client headers.
- **Identity:**
  - The account is checked before each chat, every 50 writes, and before each set of after-actions.
  - An account change or a sign-out stops the run.
- **Checkpoints never restore permission.** A restored run is paused and must be reviewed again, and any write that may have been sent counts as uncertain.

## Tests

`npm test` runs the hygiene check and every `tests/*.test.js`. The fake API (`src/fake/fake-discord.js`) covers:
- rate limits, including global ones;
- not-indexed search;
- captchas and verification;
- sign-out;
- deleted and system messages;
- search misses and stale search results;
- group DMs and deleted accounts;
- a chat of thousands of messages.

A fake clock makes paced runs finish in milliseconds.

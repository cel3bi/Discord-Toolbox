---
name: Discord Toolbox
description: A careful instrument docked beside Discord for cleaning up your own DMs.
colors:
  bg: "#fbfbfa"
  bg-dark: "#17191c"
  raised: "#ffffff"
  raised-dark: "#1f2226"
  sunken: "#f1f2f1"
  sunken-dark: "#121416"
  line: "#dcdfe2"
  line-dark: "#30343a"
  line-strong: "#8a9199"
  line-strong-dark: "#6f767f"
  text: "#16181b"
  text-dark: "#eceef0"
  muted: "#59606a"
  muted-dark: "#a6adb5"
  accent: "#0d7480"
  accent-dark: "#52c2cb"
  accent-strong: "#0a5e68"
  accent-strong-dark: "#79d4da"
  on-accent: "#ffffff"
  on-accent-dark: "#062a2e"
  accent-soft: "#e2f1f2"
  accent-soft-dark: "#15363a"
  focus: "#0d7480"
  focus-dark: "#79d4da"
  selection: "rgba(13, 116, 128, .22)"
  selection-dark: "rgba(82, 194, 203, .3)"
  danger: "#b42d34"
  danger-dark: "#f08085"
  danger-fill: "#b42d34"
  danger-fill-dark: "#c43c43"
  on-danger: "#ffffff"
  on-danger-dark: "#ffffff"
  danger-soft: "#fbe9ea"
  danger-soft-dark: "#3a1c1e"
  warning: "#865700"
  warning-dark: "#e7b450"
  warning-soft: "#fbf1dc"
  warning-soft-dark: "#352a12"
  success: "#1d7a45"
  success-dark: "#55c487"
  success-soft: "#e3f2e9"
  success-soft-dark: "#163126"
  uncertain: "#6b4fb8"
  uncertain-dark: "#b6a0f5"
  avatar-slate: "#4a5f80"
  avatar-clay: "#7a5646"
  avatar-plum: "#7e4f68"
  avatar-graphite: "#56606f"
  avatar-dusk: "#665a86"
  avatar-harbor: "#3f6470"
  avatar-bronze: "#6e5a3d"
  avatar-aubergine: "#5b4f6e"
typography:
  headline:
    fontFamily: "Segoe UI Variable Text, Segoe UI, system-ui, -apple-system, Helvetica Neue, Arial, sans-serif"
    fontSize: "18px"
    fontWeight: 600
    lineHeight: "24px"
    letterSpacing: "-0.005em"
  title:
    fontFamily: "Segoe UI Variable Text, Segoe UI, system-ui, -apple-system, Helvetica Neue, Arial, sans-serif"
    fontSize: "15px"
    fontWeight: 600
    lineHeight: "20px"
  body:
    fontFamily: "Segoe UI Variable Text, Segoe UI, system-ui, -apple-system, Helvetica Neue, Arial, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: "20px"
  body-strong:
    fontFamily: "Segoe UI Variable Text, Segoe UI, system-ui, -apple-system, Helvetica Neue, Arial, sans-serif"
    fontSize: "14px"
    fontWeight: 600
    lineHeight: "20px"
  body-sm:
    fontFamily: "Segoe UI Variable Text, Segoe UI, system-ui, -apple-system, Helvetica Neue, Arial, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: "18px"
  label:
    fontFamily: "Segoe UI Variable Text, Segoe UI, system-ui, -apple-system, Helvetica Neue, Arial, sans-serif"
    fontSize: "13px"
    fontWeight: 600
    lineHeight: "18px"
  caption:
    fontFamily: "Segoe UI Variable Text, Segoe UI, system-ui, -apple-system, Helvetica Neue, Arial, sans-serif"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: "16px"
  micro:
    fontFamily: "Segoe UI Variable Text, Segoe UI, system-ui, -apple-system, Helvetica Neue, Arial, sans-serif"
    fontSize: "11px"
    fontWeight: 600
    fontFeature: "\"tnum\""
  mono:
    fontFamily: "ui-monospace, Cascadia Mono, Consolas, monospace"
    fontSize: "14px"
    fontWeight: 600
    lineHeight: "20px"
rounded:
  pixel: "2px"
  sm: "6px"
  md: "8px"
  lg: "14px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
components:
  panel:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.text}"
    typography: "{typography.body}"
    rounded: "{rounded.lg}"
    width: "420px"
  panel-header:
    backgroundColor: "{colors.bg}"
    typography: "{typography.title}"
    padding: "0 4px 0 14px"
    height: "56px"
  launcher:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.text}"
    rounded: "12px"
    size: "48px"
  launcher-badge:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    typography: "{typography.micro}"
    rounded: "10px"
    padding: "0 6px"
    height: "20px"
  tab:
    backgroundColor: "{colors.sunken}"
    textColor: "{colors.muted}"
    typography: "{typography.label}"
    padding: "0 4px"
    height: "46px"
  tab-selected:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.text}"
  button:
    backgroundColor: "{colors.raised}"
    textColor: "{colors.text}"
    typography: "{typography.body-strong}"
    rounded: "{rounded.md}"
    padding: "0 16px"
    height: "44px"
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    typography: "{typography.body-strong}"
    rounded: "{rounded.md}"
    padding: "0 16px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.accent-strong}"
    textColor: "{colors.on-accent}"
  button-danger:
    backgroundColor: "{colors.danger-fill}"
    textColor: "{colors.on-danger}"
    typography: "{typography.body-strong}"
    rounded: "{rounded.md}"
    padding: "0 16px"
    height: "44px"
  button-quiet:
    backgroundColor: "transparent"
    textColor: "{colors.muted}"
    typography: "{typography.body-strong}"
    rounded: "{rounded.md}"
    padding: "0 12px"
    height: "44px"
  button-quiet-hover:
    backgroundColor: "{colors.sunken}"
    textColor: "{colors.text}"
  button-small:
    padding: "0 12px"
    height: "44px"
  icon-button:
    backgroundColor: "transparent"
    textColor: "{colors.muted}"
    rounded: "{rounded.md}"
    size: "44px"
  icon-button-hover:
    backgroundColor: "{colors.sunken}"
    textColor: "{colors.text}"
  icon-button-pressed:
    textColor: "{colors.accent}"
  input:
    backgroundColor: "{colors.raised}"
    textColor: "{colors.text}"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    padding: "0 12px"
    height: "44px"
  toggle:
    backgroundColor: "{colors.raised}"
    textColor: "{colors.muted}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "0 8px"
    height: "44px"
  toggle-expanded:
    backgroundColor: "{colors.accent-soft}"
    textColor: "{colors.text}"
  segmented-option:
    backgroundColor: "{colors.raised}"
    textColor: "{colors.muted}"
    typography: "{typography.label}"
    padding: "0 14px"
    height: "44px"
  segmented-option-selected:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
  checkbox:
    backgroundColor: "{colors.raised}"
    rounded: "5px"
    size: "20px"
  checkbox-checked:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
  chat-row:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.text}"
    padding: "4px 4px 4px 8px"
    height: "60px"
  chat-row-selected:
    backgroundColor: "{colors.accent-soft}"
  avatar:
    textColor: "#ffffff"
    rounded: "50%"
    size: "32px"
  avatar-group:
    rounded: "9px"
    size: "32px"
  tag:
    backgroundColor: "{colors.sunken}"
    textColor: "{colors.muted}"
    typography: "{typography.micro}"
    rounded: "4px"
    padding: "0 6px"
    height: "18px"
  notice:
    backgroundColor: "{colors.sunken}"
    textColor: "{colors.text}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.md}"
    padding: "12px"
  notice-warning:
    backgroundColor: "{colors.warning-soft}"
  notice-danger:
    backgroundColor: "{colors.danger-soft}"
  notice-ok:
    backgroundColor: "{colors.success-soft}"
  confirm-box:
    backgroundColor: "{colors.danger-soft}"
    rounded: "{rounded.md}"
    padding: "12px"
  facts-cell:
    backgroundColor: "{colors.raised}"
    typography: "{typography.title}"
    padding: "10px 12px"
  strip-cell:
    backgroundColor: "{colors.accent}"
    rounded: "{rounded.pixel}"
    size: "8px"
  strip-cell-failed:
    backgroundColor: "{colors.danger}"
  strip-cell-uncertain:
    backgroundColor: "{colors.uncertain}"
  strip-cell-empty:
    backgroundColor: "{colors.line}"
  progress-bar:
    backgroundColor: "{colors.line}"
    rounded: "3px"
    height: "6px"
  footer-bar:
    backgroundColor: "{colors.bg}"
    padding: "12px 16px"
  credit-bar:
    backgroundColor: "{colors.sunken}"
    textColor: "{colors.muted}"
    typography: "{typography.caption}"
    height: "44px"
---

# Design System: Discord Toolbox

## Overview

**Creative North Star: "The Careful Instrument"**

Discord Toolbox is an instrument docked beside Discord, not a console laid over it. A 420px panel sits at the top right of the window, 48px down and 16px in. It shows exactly what will go before anything changes, and it draws the wipe as each delete is verified. It lives in its own shadow root, so it takes no styling from the page. Its graphite neutrals sit one step away from Discord's blue greys. One teal accent carries every choice, and four state colours appear only when a state is true. Every role has a light value and a dark twin. The theme follows Discord's own unless the user picks one.

Density is a working tool's density. Text is 14px, every control is 44px tall, and 1px lines separate rows instead of cards wrapping them. A sticky footer always holds the next step. Depth comes from tone: the tab strip and credit bar are sunken, the body is ground, and fields and fact cells are raised. Only the two things that float over Discord cast a shadow: the launcher and the panel. Type is the platform's UI face at two weights, with tabular numerals on every figure. Motion is short and functional: 120ms for hover, 180ms to open, and 240ms for a strip block or a progress bar to fill.

The identity is drawn in pixels. The DT mark is built from square blocks on a 12 × 7 grid. The same square block becomes the wipe strip, where each chat's own messages are a row of blocks that clear to outlines as deletes verify. Two looks are rejected. One is the category default: a dark "nuke" console with one red Delete All button and a scrolling log. The other is imitating Discord's own UI.

**Key Characteristics:**
- A docked 420px panel that can be moved, resized from 340 to 680px and customized, and becomes a bottom sheet below 600px.
- Graphite neutrals, one teal accent and four state colours that each mean one thing, all with a light and a dark twin.
- System UI type at weights 400 and 600 only. Nothing is larger than 18px, and every figure uses tabular numerals.
- Every target is at least 44px, including "small" buttons.
- Surfaces are flat inside the panel. Only the launcher and the panel cast a shadow.
- The pixel-block DT mark and the pixel strip are the one signature.

## Colors

The palette is graphite tuned away from Discord's blue greys, with one teal for action and selection and four state hues that each mean one thing. Every role has a light value and a `-dark` twin. In the build these are the `--dt-*` custom properties on the panel's host, swapped when `data-theme="dark"` is set.

### Primary
- **Instrument Teal** (accent #0d7480 / dark #52c2cb): it fills primary buttons, checked boxes and radios, and the selected segmented option. It also draws the selected tab's underline, the progress fill and the launcher badge. In the pixel art it colours the D of the mark and every "goes" or "to go" block in the strip. An expanded toggle gets a teal border, a pressed icon button turns teal, and so do the icons beside the first-run points that are not risks.
- **Deep Teal** (accent-strong #0a5e68 / dark #79d4da): the hover colour for primary buttons.
- **On Teal** (on-accent #ffffff / dark #062a2e): text, check marks and radio dots on teal. In dark mode it flips to near-black ink on the lighter teal.
- **Teal Wash** (accent-soft #e2f1f2 / dark #15363a): marks a selected chat row, an expanded toggle, a pressed preset and the plan item that is running.
- **Focus Teal** (focus #0d7480 / dark #79d4da): the 2px focus ring, set 2px out from the element.
- **Selection Tint** (selection rgba(13, 116, 128, .22) / dark rgba(82, 194, 203, .3)): the background of selected text.

### State
- **Delete Red** (danger #b42d34 / dark #f08085, danger-fill #b42d34 / dark #c43c43, on-danger #ffffff, danger-soft #fbe9ea / dark #3a1c1e): the final button of a review that deletes, unfriends or blocks. It also colours the "My messages to delete" figure, failed blocks and results, the blocked tag and the risk icons on the first-run screen. The typed-confirmation box and its phrase use it, and so do invalid inputs and the error status line. Dark mode splits it in two: a light red (#f08085) for text on graphite and a deeper fill (#c43c43) that holds white text.
- **Waiting Amber** (warning #865700 / dark #e7b450, warning-soft #fbf1dc / dark #352a12): rate-limit, indexing and captcha waits, the interrupted-run notice, the "Run ended" notice, partial or skipped results, and the filled star of a whitelisted person.
- **Verified Green** (success #1d7a45 / dark #55c487, success-soft #e3f2e9 / dark #163126): "Verified" and "Done" results, the "Done" notice and the ok status line.
- **Uncertain Violet** (uncertain #6b4fb8 / dark #b6a0f5): uncertain blocks and results, and the deleted-account tag.

### Neutral
- **Ground** (bg #fbfbfa / dark #17191c): the panel body, the launcher face, the sticky toolbar and footer, and the selected tab.
- **Raised** (raised #ffffff / dark #1f2226): inputs, buttons, checkboxes, fact cells, disclosures and toggle panels.
- **Sunken** (sunken #f1f2f1 / dark #121416): the tab strip, the credit bar, neutral notices, tags, and the hover wash on quiet and icon buttons.
- **Hairline** (line #dcdfe2 / dark #30343a): every 1px divider (header, tabs, rows, sections, footer), the gaps in the fact grid, empty step and strip blocks, and the progress track.
- **Control Edge** (line-strong #8a9199 / dark #6f767f): the borders of buttons, inputs, checkboxes and segmented controls, the outline of a "stays" block, and the scrollbar thumb. It holds at least 3:1 against Raised and Ground in both themes, so every control boundary is visible.
- **Ink** (text #16181b / dark #eceef0): body text, names and values, and the hover colour of muted controls. Ink also colours the T of the mark.
- **Muted Ink** (muted #59606a / dark #a6adb5): ledes, hints, meta lines, unselected tabs, quiet buttons and icons at rest.

### Avatar Fills
- **Eight muted fills** (avatar-slate, avatar-clay, avatar-plum, avatar-graphite, avatar-dusk, avatar-harbor, avatar-bronze, avatar-aubergine): shown behind a white initial when Discord has no avatar image. Each user ID is hashed to one fill. They are the same in both themes and stay clear of teal and the four state hues. White initials measure 6.2:1 or more on every fill.

### Named Rules
**The One Teal Rule.** Teal is the only hue that is not a state. It marks what is chosen, what comes next and where focus is. It is never decoration, never a heading colour and never a panel background.

**The Meaning-Only State Rule.** Red, amber, green and violet appear only when their state is true. Red means delete, block or failed. Amber means waiting, partial or starred. Green means verified. Violet means uncertain. A number never turns green because it went up.

**The Twin Rule.** Every colour role has a light value and a `-dark` twin, and the theme switches by swapping the custom properties. Components name roles, never hexes. All text pairs measure 4.5:1 or more in both themes; muted ink on ground is 6.1:1 in light and 7.8:1 in dark.

## Typography

**Display Font:** none (the panel has no display tier)
**Body Font:** Segoe UI Variable Text (with Segoe UI, system-ui, -apple-system, Helvetica Neue, Arial, sans-serif)
**Label/Mono Font:** none (there is no typed confirmation phrase)

**Character:** the platform's own UI face, so the panel reads as a tool on the desk rather than a brand. Two weights and line heights on a 4px grid keep it dense and calm.

### Hierarchy
- **Headline** (600, 18px, 24px line, -0.005em): one per view, for example "Review", "What goes", "Paused: Discord wants a captcha" and the Settings section heads.
- **Title** (600, 15px, 20px line): the "Discord Toolbox" name in the header and the values in fact grids, where it uses tabular numerals.
- **Body** (400, 14px, 20px line): default text, input values and the first-run points.
- **Body Strong** (600, 14px, 20px line): buttons, chat names, h3 headings, fieldset legends and the count in each row.
- **Body Small** (400, 13px, 18px line): ledes, notices, the status line, the run line and the selection count.
- **Label** (600, 13px, 18px line): field labels and segmented options. Tabs use it on a 16px line, and small buttons and toggles drop to 13px.
- **Caption** (400, 12px, 16px line): hints, meta lines ("Friend · Oct 2025 to Nov 2026"), step names, fact labels, legends, the credit and the line that explains a disabled button.
- **Micro** (600, 11px, tabular): the launcher badge, tags and toggle counts.
- **Mono** (600, 14px, 20px line): the confirmation phrase, in red.

### Named Rules
**The Two Weights Rule.** Weights are 400 and 600 only. Hierarchy comes from the size steps (11, 12, 13, 14, 15 and 18px) and from weight, never from a third weight or from colour alone.

**The Tabular Figures Rule.** Every number that changes or is compared uses tabular numerals: counts, percentages, "N of M", fact values and number inputs. Live counters must not jitter.

**The 18px Ceiling Rule.** Nothing in the panel is larger than 18px. It is a docked tool, and size never stands in for importance.

## Layout

The panel is one column with a fixed frame and a scrolling stage. From top to bottom:

- **Header** (56px): the mark, then the name over a "Signed in as …" line, then a collapse button.
- **Tab strip** (46px): five equal columns: DM Cleaner, People, Tidy up, History and Settings.
- **Status line:** collapses to nothing when it is empty.
- **Stage:** the scrolling area for the current tool.
- **Credit bar:** a 44px "created by @cel3bi" link on a sunken bar.

Two 44 × 44px resize grips sit in the bottom corners. The left one grows the panel to the left and down, the right one to the right and down. Both also resize with the arrow keys.

**Placement and size.** The panel docks 48px from the top and 16px from the right.
- **Width:** 420px, never wider than the viewport minus 16px. The user can resize it from 340 to 680px.
- **Height:** docked, it fills the viewport under Discord's title bar (the viewport minus 64px). Once the user resizes, their height from 360 to 1200px is kept. Floating, it never runs past the bottom edge.
- **Moving:** dragging the header, or the move handle at its left, floats the panel. It stays 8px inside the window, snaps to an edge or the dock line within 18px, and its position is remembered. The move handle also moves it with the arrow keys: 12px per press, or 40px with Shift. Double-clicking the header docks it again at full height, keeping its width.
- **Launcher:** a 48px button 16px from the right and 96px from the bottom, or 56px when the large launcher is chosen. It can be dragged, or moved with the arrow keys: 12px per press, or 40px with Shift.

**Customize.** The sliders button in the header opens a non-modal popover over the stage. It holds:
- theme;
- accent: Teal, Ocean, Rose and Slate, each checked to 4.5:1 or better in both themes;
- density: Comfortable or Compact. Compact tightens padding and type but keeps every target at 44px;
- panel opacity from 70 to 100%, plus a background blur that applies only below 100%;
- size presets (Compact 360 × 560, Standard 420, Wide 540) and "Dock to the right". The preset that matches, and Dock while docked, carry the same ink outline as a chosen swatch;
- launcher size, and "Reset look".

Escape or the close button closes it. All of it is saved with the layout.

**Inside a tool.** Views are padded 16px with 16px gaps, tightened to 12px in list headers. Lists run full bleed with 1px dividers. A list carries a sticky toolbar at its top: quiet selection tools on the left and a count on the right.

DM Cleaner's chat list is one screen:
- search, then a Show row (All, Friends, Not friends, Groups) as a segmented control with counts;
- the Filters, Presets and Find older toggles as one quiet row of text buttons;
- the sticky select bar: one box lined up with the rows' boxes (ticks or clears every chat shown, a dash when some are ticked) and "N ticked · M not shown";
- the rows, which keep their order while background work runs: new rows join at the end, and only a new filter, search or preset re-sorts;
- a sticky action bar with two labelled selects side by side (Delete, Then), one muted line saying what happens to each kind, quiet Options and Dry run buttons, and the danger "Delete in N chats".

Delete opens the confirm sheet over the panel: a dimmed scrim, a raised card with the question as its heading ("Delete your messages?", "Unfriend 3 people?"), label and value pairs (chats, what goes, my messages, then, account), one muted line of notes, and Cancel beside the action. Focus starts on Cancel and stays in the sheet; Escape cancels. The action button waits 0.7 s before it takes a click.

More options opens the detailed What goes and After pages. The review's way back returns to the list.

The fact grid has two columns separated by 1px hairline gaps. An odd last cell spans both columns.

**Spacing rhythm.** Spacing steps are 4, 8, 12 and 16px. Two smaller nudges recur: 6px between a label and its field, and 10px between an icon column and its text. Strip blocks sit 2px apart.

**Responsive.** The panel is a size container, so its own width drives the layout:
- **400px or less:** the per-option counts in full-width segmented controls hide.
- **380px or less:** chat rows drop the avatar, tabs drop to 12px, the fact grid becomes one column and strip blocks shrink to 7px.
- **Viewport 600px or less:** the panel becomes a full-width bottom sheet with a height of min(82dvh, 760px). Only its top corners are rounded, and the header no longer drags or resizes.

### Named Rules
**The 44px Floor Rule.** Every target is at least 44 × 44px. That covers buttons (small ones too), icon buttons, inputs, selects, tabs (46px), checkbox and radio rows, disclosure summaries, segmented options, the checkbox area in each row, the credit link and the resize grip. "Small" changes padding and type size, never height.

**The Sticky Next Step Rule.** Every step ends in a sticky footer bar. It holds the way back as a quiet button on the left and exactly one primary or danger action on the right. When that action is disabled, a 12px muted line above it says why.

## Elevation & Depth

The system is flat inside the panel and lifted only where it floats over Discord. Depth inside comes from tone: sunken (tab strip, credit bar, tags, neutral notices) sits below ground (the body), and raised (fields, buttons, fact cells, disclosures) sits above it. 1px hairlines do the rest. The "stays" and "deleted" strip blocks use a 1px inset ring as an outline. That ring draws the block's shape; it is not elevation.

### Shadow Vocabulary
- **Float, light** (`box-shadow: 0 14px 36px rgba(18, 24, 30, .16), 0 2px 6px rgba(18, 24, 30, .08)`): the launcher and the panel, in light mode.
- **Float, dark** (`box-shadow: 0 16px 40px rgba(0, 0, 0, .42), 0 2px 8px rgba(0, 0, 0, .3)`): the same two surfaces in dark mode, deeper so they separate from Discord's dark grounds.

### Named Rules
**The Two Floaters Rule.** Only the launcher and the panel cast a shadow, because only they float over Discord. Nothing inside the panel lifts: no card shadows and no hover lift.

## Shapes

Corners grow with the size of the thing:
- **Fields (6px):** inputs, selects, the credit link and quick-pick rows.
- **Controls and containers (8px):** buttons, icon buttons, toggles, segmented controls, disclosures, notices, toggle panels, the fact grid and the confirm box.
- **The panel (14px):** as a bottom sheet it keeps only its top corners.
- **The launcher (12px).**
- **Small parts get small radii:** 5px for checkboxes, 4px for tags, 3px for the progress bar, and 2px for pixel blocks.
- **Round shapes:** avatars are circles (group DMs get a 9px rounded square), radios are circles, and the launcher badge is a pill.

Borders are 1px everywhere, except checkbox and radio borders, which are 1.5px. The selected tab is marked by a 2px underline, not a box.

**The DT mark** is a D (6 columns) and a T (5 columns) on a 7-row grid, separated by one empty column. Each cell is a square `rect` drawn with crisp edges at a whole-pixel size: 2px in the header, 3px in the launcher. The D is teal and the T is ink. The userscript icon draws the same cells on a 16px graphite tile with a 3px corner.

**Icons** are one authored set: a 24px grid, 1.75px strokes with round caps and joins, drawn in `currentColor`.
- **Sizes:** 20px by default, 18px in buttons, 16px in small buttons and toggles, 14px on the resize grip and 12px in the badge.
- **Fill:** the star fills when a person is starred. Nothing else fills.
- **Labels:** icons are always `aria-hidden` and always sit beside a text label or inside a control with an `aria-label`.

### Named Rules
**The Square Pixel Rule.** Pixel elements stay square: mark cells, strip blocks and legend keys. They use whole-pixel sizes and at most a 2px corner, with no gradients. The only motion they get is a colour change.

## Components

### Buttons
Plain, bordered, 44px and quick to read.
- **Shape:** gently rounded (8px).
- **Default:** a raised fill, ink text and a 1px Control Edge border. Type is 600 14px and padding is 0 16px. On hover the border darkens to ink. Used for Download report, Try again, Skip, Stop and Pause.
- **Primary:** a teal fill and border with On Teal text, deepening to Deep Teal on hover. Used for every "Next: …" button, "I understand", "Back to chats", "Done" and People or Tidy up actions that are easy to take back, such as "Mark 12 read". The pause button turns primary when it reads Resume.
- **Danger:** a Delete Red fill with white text that brightens slightly (1.08) on hover. It marks the buttons that delete, unfriend, block or leave: "Delete in N chats", "Delete now", "Unfriend 3", "Leave 2", and the confirm sheet's action for them.
- **Quiet:** transparent with muted text and 0 12px padding. Hover gives a sunken wash and ink text. Used for the way back (with a chevron-left), Options, Dry run, Discard and Clear History.
- **Small:** 13px type and 0 12px padding, still 44px tall.
- **Disabled:** 45% opacity and a not-allowed cursor. The footer explains why.
- **Icons:** a chevron-right trails "Next" labels. Skip, Stop, Pause and Resume, Download and Undo lead with an icon.
- **Two-press clear:** "Clear History" arms itself as "Press again to clear" for 4 seconds.
- **Icon button:** 44px square, transparent and muted. Hover gives a sunken wash with ink. Pressed turns teal, except the row star, which turns amber.

### Chips
- **Toggle:** a small bordered button with a 16px icon, a label and an optional teal count pill (18px tall). Expanded, it gets a teal border, the teal wash and ink text. Toggles sit in one row of three (two in People), and at most one panel is open at a time. That panel opens below the row as a raised, 8px-radius body.
- **Preset option:** a full-width 44px row with an icon, a bold name and a hint. Hover gives a sunken wash. When pressed it shows the teal wash and a teal check.
- **Tag:** 18px tall with a 4px corner, sunken fill, a 1px hairline and muted 11px 600 type. Blocked tags use red text, and deleted-account tags use violet.

### Cards / Containers
- **Notice:** a 20px icon column beside the text, with 12px padding, an 8px corner and 13/18 type. A neutral notice is sunken with a muted icon. Warning, danger and ok notices use their soft fill, a border mixed at 35% of the state colour, and a state-coloured icon.
- **Fact grid:** a two-column definition list with an 8px outer corner and 1px hairline gaps. Each raised cell is padded 10px 12px and stacks a 12px muted label over a 15px 600 tabular value. Danger values are red.
- **Confirm box:** a Delete Red wash with a border that mixes 40% red into the hairline and an 8px corner. It states the rule, shows the phrase in red mono and puts a text input below.
- **Disclosure:** raised, with a 1px hairline and an 8px corner. The summary row is 44px, and its chevron turns 180° over 180ms.
- **Shadow strategy:** none (see Elevation & Depth).

### Inputs / Fields
- **Style:** 44px tall, raised, with a 1px Control Edge border, a 6px corner, 0 12px padding and 14px body type. Placeholders are muted, and the border darkens to ink on hover. Textareas start at 88px tall. Number inputs are 96px wide with tabular numerals. The search field insets a 20px icon 12px from the left and pads its text 40px.
- **Focus:** the global ring, 2px solid Focus Teal set 2px out.
- **Error / Disabled:** an invalid field takes a red border. A disabled checkbox drops to 45% opacity, or 35% inside a chat row.
- **Checkbox and radio:** custom 20px boxes with a 1.5px Control Edge border and a raised fill. Checkboxes have a 5px corner and radios are circles. When checked they fill teal with an On Teal check or dot. They always sit in a 44px label row with a 12px gap, and hints sit under the label in 12px muted type.
- **Segmented control:** a radio group inside a 1px Control Edge frame with an 8px corner. Options are 44px tall, in 600 13px muted type on a raised fill. The selected option fills teal with On Teal text, and the arrow keys move the selection. A full-width variant splits into equal columns with counts that hide below 400px.

### Navigation
- **Header:** a 56px row: a 44px move handle, the mark at 2px cells, the 15px title over a muted 12px account line that truncates, a sliders button for Customize, then a chevron-down collapse button. The whole header drags (grab cursor) except on a bottom sheet, where the move handle hides.
- **Tabs:** a sunken strip of five equal 46px tabs in 600 13px muted type, turning ink on hover. The selected tab gets the ground fill, ink text and a 2px teal underline. Focus moves with the arrow keys and Home/End, and the focus ring sits 3px inside the tab.
- **Updating in place:** background ticks are batched to one render per frame and only the tab on screen renders. Rows, stars, counts and dropdown options are updated in place, never rebuilt, so a click or an open dropdown is never lost.
- **Launcher:** 48px, ground fill, a 1px hairline border and a 12px corner, with the Float shadow and the mark at 3px cells. On hover the border strengthens, and on press it scales to .96. During a run, its teal badge shows the percentage done (up to 99%), or a pause icon when the run is paused.

### Chat Row
The main list item, shared by DM Cleaner, People and Tidy up.
- **Grid:** a 44px checkbox area, a 32px avatar, the name (600, truncated) over a 12px muted meta line, a right-aligned count (600 14px over a small "mine"), then a 44px star. The row is at least 60px tall with a 1px hairline beneath.
- **Avatar:** the Discord image when there is one. Otherwise a white initial on a hashed avatar fill.
- **States:** a selected row gets the teal wash. A starred row is protected: its name turns muted and its checkbox is disabled.
- **Plan item** (review, run, summary): padded 12px 16px. A name and a right-hand figure (13px muted, tabular) sit over a strip, a result line in 12px 600 coloured by its state, and an after-action line in 12px muted. The running item gets the teal wash.

### Pixel Strip
The signature: the wipe drawn as blocks.
- **Size:** up to 24 blocks of 8px, 2px apart (7px blocks below 380px). A chat with 24 messages or fewer gets one block per message. Above 24 the counts are scaled to 24 blocks, and failed and uncertain results each keep at least one block.
- **In the review:** a teal fill means the message goes. A Control Edge outline means it stays. A chat that holds none of your messages shows one hairline block.
- **In the run and summary:**
  - a teal fill is still to go;
  - a teal outline is deleted and verified (this includes messages already gone);
  - red is failed;
  - violet is uncertain;
  - a Control Edge outline was kept or skipped.
- **Motion:** blocks change colour over 240ms.
- **Legend and labels:** a legend with 8px keys sits above the list. The strip is `aria-hidden`, so the row's figure ("5 of 5") and result line carry the same facts in text.

**The Verified Clear Rule.** A block turns from a fill to an outline only when Discord confirms the delete. Failed and uncertain results keep their own colours and are never folded into "done".

### Progress
- **Style:** a 6px bar with a hairline track, a teal fill and a 3px corner. Its width eases over 240ms. Above it, a 12px muted line says what is being counted.
- **Indeterminate:** a 30% segment slides across every 1.4s.

## Do's and Don'ts

### Do:
- **Do** take every colour from the role tokens and give each a `-dark` twin. Switch themes only through `data-theme` on the host.
- **Do** keep every target at 44px or more, small buttons included.
- **Do** end each step with the sticky footer. Put the quiet back button on the left and one primary or danger action on the right. When the action is disabled, add a 12px muted reason above it.
- **Do** name the action and its count on the commit button ("Delete 16 messages", "Apply 3 changes"), and name the next step on forward buttons ("Next: what goes").
- **Do** write plain, sentence-case copy with figures: "3 deleted · 1 failed · 1 uncertain". Use "about" for estimates, "~" in tight figures, a middle dot between meta facts and an ellipsis while work is under way ("Counting…").
- **Do** pair every strip, icon and coloured state with text. The strip is `aria-hidden`, so its figure and result must say the same thing.
- **Do** draw icons from the authored 24px set, with 1.75px round strokes in `currentColor`. Add a path to the set instead of importing a library.
- **Do** respect reduced motion: all animation and transition time drops to 1ms.
- **Do** respect forced colours: the panel, launcher, buttons, inputs, rows and disclosures get 1px CanvasText borders, and focus and the selected tab use Highlight. Strip and legend blocks keep their colours.
- **Do** keep risk statements plain and visible, with red alert icons on the first-run screen.

### Don't:
- **Don't** build the "nuke" console: a dark screen with one red Delete All button and a scrolling log.
- **Don't** imitate Discord's own UI: no blurple, no Discord status colours and no copied Discord chrome.
- **Don't** use red, amber, green or violet for anything but their state. They are never decoration or category colours.
- **Don't** add shadows inside the panel or lift anything on hover.
- **Don't** enable the danger button before the review is frozen and, on big runs, the confirmation phrase has been typed.
- **Don't** add a third type weight, a display face or any text above 18px.
- **Don't** use emoji, exclamation marks or filler in the interface copy.
- **Don't** show green, "Done" or a cleared block until the delete is verified. A running count is not proof.

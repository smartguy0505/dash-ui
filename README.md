# dash-ui

The look of my dashboards (an agent monitor, a fleet monitor, a leaderboard, a payout page and a balances page) as one kit:

- **`dash.css`**: the colour tokens, light and dark, and every component;
- **`dash.js`**: the formatters, small HTML builders, inline charts, toasts and fetch/poll helpers those pages kept rewriting;
- **`dash-utils.css`** (optional): utility classes in the style of Tailwind (`flex gap-3 p-4 md:grid-cols-3 text-muted`), made from the same tokens, for laying out a page without writing CSS.

It's plain CSS and one plain script: no build step, no dependencies, no framework. A page links the two files (or pastes them in) and writes ordinary HTML.

## Screenshots

<picture><source media="(prefers-color-scheme: dark)" srcset="screenshots/overview-dark.webp"><img src="screenshots/overview-light.webp" alt="An overview page: limits in the top bar, a sidebar, stat tiles, a donut, gauges and a column chart"></picture>

<table>
  <tr>
    <td width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="screenshots/portfolio-dark.webp"><img src="screenshots/portfolio-light.webp" alt="Balances: a big number, stat tiles and a table that is sorted, paged and edited"></picture><br><sub>Balances: a big number, stat tiles, a table to sort, page and edit</sub></td>
    <td width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="screenshots/fleet-dark.webp"><img src="screenshots/fleet-light.webp" alt="Servers: a status banner, stat tiles and a card per server"></picture><br><sub>Servers: a status banner and a card for each</sub></td>
  </tr>
  <tr>
    <td width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="screenshots/board-dark.webp"><img src="screenshots/board-light.webp" alt="A kanban board with a card being dragged into another column"></picture><br><sub>A board: <code>Dash.board</code></sub></td>
    <td width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="screenshots/charts-dark.webp"><img src="screenshots/charts-light.webp" alt="Column charts and lines over time"></picture><br><sub>Charts: columns, lines with a crosshair</sub></td>
  </tr>
  <tr>
    <td width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="screenshots/tables-dark.webp"><img src="screenshots/tables-light.webp" alt="A table with sorting, filters, shares and a pager"></picture><br><sub>Tables: sorted, filtered, cards on a phone</sub></td>
    <td width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="screenshots/lists-dark.webp"><img src="screenshots/lists-light.webp" alt="Trees, a tree to tick, a list to put in order and a list to pick from"></picture><br><sub>Lists and trees: to pick from, tick and put in order</sub></td>
  </tr>
  <tr>
    <td width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="screenshots/forms-dark.webp"><img src="screenshots/forms-light.webp" alt="Choices, a select, a slider, a date, a file drop, steps and progress"></picture><br><sub>Forms, steps, progress</sub></td>
    <td width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="screenshots/palette-dark.webp"><img src="screenshots/palette-light.webp" alt="A command palette over the page"></picture><br><sub>Ctrl+K: <code>Dash.palette</code></sub></td>
  </tr>
  <tr>
    <td width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="screenshots/docs-dark.webp"><img src="screenshots/docs-light.webp" alt="The docs: a component, live, with its code under it"></picture><br><sub>The docs: every piece live, with its code</sub></td>
    <td width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="screenshots/heatmap-dark.webp"><img src="screenshots/heatmap-light.webp" alt="A heatmap of a week by the hour, in the docs"></picture><br><sub>Heatmaps: <code>Dash.heatmap</code></sub></td>
  </tr>
  <tr>
    <td width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="screenshots/devices-dark.webp"><img src="screenshots/devices-light.webp" alt="Devices: sensor nodes with signal, battery and readings, and how many are online"></picture></td>
    <td width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="screenshots/pins-dark.webp"><img src="screenshots/pins-light.webp" alt="Device cards, a board's pins as a header, and a serial console"></picture></td>
  </tr>
  <tr>
    <td width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="screenshots/linux-dark.webp"><img src="screenshots/linux-light.webp" alt="A Linux box's own page: CPU, memory and disk, a temperature, CPU over time and network rates, here with made-up data"></picture><br><sub>A Linux box: <code>examples/agent.py</code></sub></td>
    <td width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="screenshots/serial-dark.webp"><img src="screenshots/serial-light.webp" alt="A console talking to a stand-in board over Web Serial, in the docs"></picture><br><sub>A board on USB: <code>Dash.serial</code></sub></td>
  </tr>
</table>

On a phone:

<picture><source media="(prefers-color-scheme: dark)" srcset="screenshots/overview-phone-dark.webp"><img src="screenshots/overview-phone-light.webp" alt="The overview on a phone" width="270"></picture> <picture><source media="(prefers-color-scheme: dark)" srcset="screenshots/portfolio-phone-dark.webp"><img src="screenshots/portfolio-phone-light.webp" alt="The balances on a phone" width="270"></picture> <picture><source media="(prefers-color-scheme: dark)" srcset="screenshots/fleet-phone-dark.webp"><img src="screenshots/fleet-phone-light.webp" alt="The servers on a phone" width="270"></picture> <picture><source media="(prefers-color-scheme: dark)" srcset="screenshots/esp32-phone-dark.webp"><img src="screenshots/esp32-phone-light.webp" alt="An ESP32's own page on a phone, with the small kit: uptime, memory, Wi-Fi, the board's card and its memory gauges, here with made-up data" width="270"></picture>

All data in them is made up. `node tools/shots.mjs` takes them again.

## What is here

**The docs** are in `docs/`: a page for each part of the kit and each utility group, with live examples, their code to copy, a preview on a phone and in the other theme, and a search. Serve this folder and open `/docs/`.

| | |
|---|---|
| `docs/` | the docs site (written by `node tools/docs.mjs` from `docs-src/`) |
| `index.html` | every component by its class, with a sidebar to them, made-up data, light and dark |
| `examples/overview.html` | an agent-dash style page: top-bar limits, a collapsible sidebar, donut, gauges, column chart, cards |
| `examples/portfolio.html` | balances and payout style: hero number, stats, toolbar, sortable paged table, editor dialog, live updates |
| `examples/fleet.html` | fleet and leaderboard style: status banner, server cards, timeline lanes, leaderboard with server rows and a drawer |
| `examples/devices.html` | devices: sensor nodes, a gateway that is a small Linux box, a board's pins and its console, all made up |
| `examples/linux.html`, `examples/agent.py` | a Linux box's own page, and the agent that serves it: `python3 examples/agent.py` (standard library only, read-only) |
| `examples/esp32/` | an ESP32's own page, with the small kit: `index.html`, the board's copy of it gzipped (`index.html.gz`, `page.h`), and the sketch that serves it (`esp32.ino`, not compiled here) |
| `small/` | the small kit: the parts of `dash.css` and `dash.js` a page served by a device needs (written by `node tools/small.mjs`) |
| `examples/login.html` | the sign-in page |
| `examples/starter.html` | the smallest useful page; copy it to start a new dashboard |
| `examples/utilities.html` | a page laid out with `dash-utils.css` and no CSS of its own |
| `CONTRIBUTING.md` | how to change the kit: for people and for coding agents |
| `LICENSE` | MIT |

To look at them:

```sh
python3 -m http.server 8096 --bind 127.0.0.1    # in this folder
ssh -L 8096:127.0.0.1:8096 <this server>         # from your machine, then open http://127.0.0.1:8096/
```

## Using it

```html
<head>
  <link rel="stylesheet" href="dash.css">
  <script src="dash.js"></script>   <!-- in <head>: puts the saved light/dark choice on before the page paints -->
</head>
<body>
  <header class="topbar">
    <div class="brand"><span class="mark">M</span><h1>My dashboard</h1></div>
    <span class="sub">what it watches</span>
    <div class="top-right"><span id="live"></span></div>
  </header>
  <main class="page">
    <div class="stats" id="stats"></div>
    <div class="panel"><div class="panel-head"><h3>Items</h3></div><div id="table"></div></div>
  </main>
  <script>
    const table = Dash.table('table', {            // sortable, cards on a phone, keeps the reader's place
      columns: [
        { key: 'name', label: 'Name', main: true },
        { key: 'value', label: 'Value', num: true, format: (v) => Dash.fmt.compact(v) },
        { key: 'at', label: 'Updated', html: (i) => Dash.ago(i.at) },   // "12 min ago", kept current
      ],
      sort: { key: 'value', dir: 'desc', store: 'items.sort' },
    });
    Dash.poll(async () => {                        // now, then every 15 s, again when the tab comes back
      const items = await Dash.api('api/items');   // a failure shows in the top bar; it keeps retrying
      Dash.render('stats', Dash.stat('Items', items.length) + Dash.stat('Total', Dash.fmt.compact(Dash.sum(items, 'value'))));
      table.update(items);
    }, 15000, { live: 'live' });                   // live: the top bar's status follows by itself
  </script>
</body>
```

`examples/starter.html` is this page, working.

Four habits keep a dashboard short:

- **`Dash.render(id, html)` instead of `innerHTML =`** for anything that refreshes. It writes only when the HTML changed, waits while the reader is selecting text there, and keeps the focused control (and what's typed in it), open `<details>` and inner scroll positions. Give elements that should keep their state an `id` or a `data-key`. Pass `{ force: true }` to write anyway.
- **`Dash.poll(fn, ms, { live: 'live' })`** runs the top bar's status for you: Connecting…, Live, the error (and it keeps retrying), or "No update since 14:05" when updates stop.
- **`Dash.table(id, { columns })`** for a list: sorting, paging, a search filter, CSV, cards on phones and an empty state, from one description of the columns.
- **Attributes instead of handlers:** `data-copy`, `data-tooltip`, `data-toggle-side`, `data-theme-set` and `data-dismiss` work with no code, and so does a `<details class="menu">` (see the end of the dash.js section).

**A page that must be one file** (a server that sends only the page): put `<style id="dash-ui-css"></style>` and `<script id="dash-ui-js"></script>` in its `<head>`, then run `python3 tools/paste.py page.html` to fill them, and again after the kit changes. `--check` says whether a page's copy is current. Nothing in either file refers to the other or to a path.

**Copies and versions:** a dashboard keeps its own copy of the two files (the balances dashboard has them in `public/dash-ui/`). The first line of each file names the version, and `CHANGELOG.md` says what each version added. Versions only add things, so a newer copy can replace an older one. When a page needs something the kit lacks, add it here, then copy the files again; don't edit a copy.

## Utilities: dash-utils.css

Link it after `dash.css`, and lay out a page with classes instead of a `<style>`:

```html
<link rel="stylesheet" href="dash.css">
<link rel="stylesheet" href="dash-utils.css">

<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">…</div>
<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">…</div>
<section class="panel p-0 md:col-span-2"><ul class="list-none m-0 p-0 divide-y">…</ul></section>
```

There is no build step: the file holds a fixed set of about 3,600 classes (220 KB, 26 KB gzipped). `tools/utils.mjs` writes it from the kit's tokens, and a test checks that the committed file is what the script writes. The names are Tailwind's wherever the kit allows it, so most of what you know carries over. What is there:

| Group | Classes | Variants |
|---|---|---|
| display | `block` `inline-block` `inline` `flex` `inline-flex` `inline-grid` `contents` `flow-root` `list-item` `hidden` | widths, `max-sm:` `max-md:`, `dark:`, `print:`, `group-hover:` |
| position | `static` `relative` `absolute` `fixed` `sticky`; `inset-*` `inset-x-*` `top-*` `right-*` … (0, px, 1–8, auto, full, 1/2) | widths (position) |
| flex | `flex-row` `flex-col` (`-reverse`) `flex-wrap` `flex-nowrap` `flex-1` `flex-auto` `flex-none` `grow-0` `shrink` `shrink-0` `basis-*` `order-*` | widths |
| grid | `grid-cols-1…12` `grid-cols-fit-32…96` (as many columns as fit, each at least 128…384 px) `col-span-*` `col-start-*` `grid-rows-*` `row-span-*` `grid-flow-*` | widths (columns, spans, flow) |
| alignment | `justify-*` `items-*` `self-*` `content-*` `place-*` `justify-items-*` | widths (justify, items, self) |
| spacing | `p-*` `px-*` `py-*` `pt-*` …, `m-*` (also `-m-*`, `m-auto`), `gap-*` `gap-x-*` `gap-y-*`, `space-x-*` `space-y-*` | widths (steps 0–16) |
| sizes | `w-*` `h-*` `size-*` (4 px steps, `full`, `fit`, `min`, `max`, fractions like `w-1/2`), `min-w-*` `max-w-xs…7xl` `max-w-prose` `max-w-page`, `min-h-*` `max-h-*` | widths (`w-*` fractions and larger steps, `max-w-*`) |
| text | `text-xs sm md base lg xl 2xl 3xl 4xl 5xl`, `text-left/center/right`, `font-mono` `font-medium` `font-semibold` `font-bold`, `leading-*` `tracking-*` `uppercase` `truncate` `line-clamp-1…6` `whitespace-*` `break-words` `break-anywhere` `text-balance` `tabular-nums` `underline` `list-none` | widths (size, align); `hover:` `group-hover:` `focus-visible:` (underline) |
| colour | `text-*` `bg-*` `border-*` `fill-*` `stroke-*` `accent-*` `ring-*` for every token (`muted`, `faint`, `line`, `soft`, `card`, `blue`, `ok`, `warn`, `bad`, …) and `tone`, `current`, `transparent`, `white`, `black`; tints `bg-blue/10` (5, 10, 15, 20, 30, 50) and `border-blue/30` (20, 30, 50) | `hover:` `group-hover:` `active:` `dark:`; borders `focus:` `focus-visible:` `focus-within:` |
| borders | `border` `border-0` `border-2` `border-t` … `border-dashed` `divide-x` `divide-y`, `rounded-sm` `rounded` `rounded-md` `rounded-lg` `rounded-xl` `rounded-full` `rounded-t-*` … | |
| effects | `shadow` `shadow-pop` `shadow-none`, `ring-0…4` `ring-inset`, `opacity-*`, `transition` `duration-*` `ease-*`, `animate-spin` `animate-pulse`, `rotate-*` `scale-*`, `cursor-*` `select-none` `pointer-events-none` `resize-*` | `hover:` (shadow, rotate, scale, opacity), `focus:` `focus-visible:` `focus-within:` (ring), `active:` (scale), `disabled:` (opacity, cursor) |

How it fits the kit:

- **The widths are the kit's own.** `sm:` starts at 641 px, just past the kit's phone layout (640 px and below). `md:` starts at 901 px, past its smaller-screen layout (900 px and below). `lg:` starts at 1024 px and `xl:` at 1280 px. As in Tailwind, a class without a prefix works at every width and a prefixed one from that width up. `max-sm:` and `max-md:` work up to the kit's two widths, as `.hide-sm` and `.stack-md` do. This differs from Tailwind's numbers (640/768) on purpose: a page switches where the kit's components switch.
- **Colours are the kit's tokens**, so `bg-card text-muted border-line` follow light and dark by themselves. `dark:` is for the few things that should differ, like `dark:hidden` on a light-only image. It follows the system setting unless the page is set to light, and `data-theme="dark"`, the same two ways the palette does. A tint like `bg-blue/10` is the colour at 10 % over what is behind it.
- **A utility wins over the kit's rules:** `class="btn px-8"` or `class="panel p-0"` does what it says. Every rule is written `.p-0:not(#\#)`. The `:not()` matches every element but counts as an id, so it outranks the kit's two- and three-class rules without `!important`. A `style=""`, the `hidden` attribute and `!important` rules (the kit's `.hide-sm`, say) still win. For the rare case where the page's own CSS must beat a utility, use an id or `!important` there.
- **Names the kit already uses keep the kit's meaning:**
  - `grid` is the kit's grid: display grid with a 14 px gap and `var(--cols, 2)` columns. With `grid-cols-*` and `gap-*` it works like Tailwind's. `sm:grid` and the other prefixed forms are plain `display: grid`.
  - `grow` is the kit's `flex: 1; min-width: 0`.
  - `invisible` and `sr-only` come from `dash.css` and mean what they do in Tailwind.
  - `table`, `ring` and `outline` are kit pieces, so there is no plain `table`, `ring` or `outline` utility. Use `ring-2` or `outline-none`.
  - On a `.btn`, `block` is the kit's full-width button. On `.stats`, `fixed` is the kit's fixed column count. On a `.table`, `sticky` is the kit's sticky header. Everywhere else they are display: block and position: fixed or sticky.
  - The kit's grouped table rows (`tr.group`) are groups for `group-hover:` too.
- **No arbitrary values** (`w-[37px]`): with no build step there is nothing to write them. Use the page's CSS, a `style=""`, or a custom property the kit reads (`--cols`, `--lines`, `--stat-min` …).
- **Pages with a strict style policy** can use every utility: it's a stylesheet, not `style=""`.
- A page that must be one file adds `<style id="dash-ui-utils"></style>` after `<style id="dash-ui-css"></style>`, and `tools/paste.py` fills it too.
- Before adding the file to an existing page, check the page's own CSS for classes with the same names (`hidden`, `flex`, `border`, `truncate` …). They would get the utility as well.

To change the set, edit `tools/utils.mjs` and run `node tools/utils.mjs` (or `npm run utils`), then the tests.

## The look

These are the rules the five dashboards settled on and the user approved ("looks good, I like that style and color").

- **Colour:** warm neutral backgrounds (`#f5f4ef` light, `#151514` dark) with white or near-black panels. The page follows the system light/dark setting unless the person picks one.
- **Surfaces:** panels and cards have a 14 px radius, a 1 px line and a soft shadow (no shadow in dark).
- **Status:** colour is a tint behind coloured text, `color-mix(in srgb, var(--c) 12%, var(--card))`. Pills show statuses, small rounded tags show facts.
- **Chrome:** a slim one-line top bar, never a boxed one. No heavy chrome.
- **Type:** 15 px base text. Numbers are always `tabular-nums`. Section titles are small uppercase muted labels.
- **Charts:** inline SVG or CSS in the page's own colours. No chart libraries.
- **Phones:** the top bar stops sticking, and tables turn into one small card per row.
- **Copying:** reuse these classes and tokens; don't add new colours or one-off styles.

## Colours

Surfaces and text: `--bg`, `--card`, `--soft` (a block inside a card, table headers), `--line`, `--text`, `--muted`, `--faint`.

| tone | light | dark | used for |
|---|---|---|---|
| `accent` | `#a7493d` | `#e08a68` | the brand's colour, shares |
| `blue` | `#2158d4` | `#7ba7ff` | working, links, focus, selection, default bars |
| `ok` | `#157838` | `#4ade80` | healthy, paid, up |
| `warn` | `#a84e08` | `#f0b04a` | stale, probation, outside the cut |
| `bad` | `#c81e1e` | `#ff7d7d` | errors, incidents, blocked, down |
| `orange` | `#b83e0b` | `#ff9b55` | needs you (agent-dash's "waiting"; deliberately not `warn`) |
| `teal` | `#0f766e` | `#42d3bf` | running, a second part of a bar |
| `purple` | `#6d3fd1` | `#b79dff` | shell |
| `pink` | `#b5179e` | `#f28fd8` | ultra |
| `gold` `silver` `bronze` | `#965b07` … | `#f0c04a` … | medals, USD |
| `idle` | `#6b6862` | `#a7a59e` | idle, closed |
| `neutral` | `--muted` | | default grey |

**Lines in a chart** have four colours of their own, `series-1` to `series-4` (`--series-1`…): light `#2158d4` `#d9650c` `#2a9a88` `#a13283`, dark `#1967ee` `#d96623` `#26aa96` `#a4469e`. Every pair can be told apart in both themes, by colour-blind readers too, which isn't so of the tones. They are for lines, dots and keys, not for text.

**Contrast:** every tone clears WCAG AA (4.5:1) as text on a card and inside its own tinted pill, tag, rank or avatar (10–14 % tints), light and dark. `--muted` and `--faint` clear it on a card, the page, a block, the track of a `.seg`, rows that are selected, marked or pointed at, and callouts; not on a dark fill, such as a primary button. `accent` clears it on a card, the page and a block too, and every tone clears it inside an avatar (14 %). A dimmed row (`tr.dim`) is faded by colour, so its text still clears it. Tests keep it that way: for the tokens, and for all the text that the gallery, the examples and the docs show when they open.

**How colour reaches a component:** every coloured component draws with one variable, `--c`, and a tone class sets it. So `<span class="pill ok">`, `<span class="tag teal">`, `<div class="panel ring bad">`, `<span class="bar warn">` and `<span class="dot orange">` all work the same way.

- Components set their own default with `:where()`, so any tone class wins.
- A `.dot`, or text with `.tone`, takes the colour of the pill, card or row it sits in.
- `up`, `down` and `flat` are tones too, for changes.

**Light and dark:** `<html data-theme="light|dark">` forces one; no attribute follows the system. `Dash.theme` remembers the choice (`localStorage` `dash.theme`). Buttons with `data-theme-set="system|light|dark"` switch it. The dark palette is written twice in `dash.css`, and a test keeps the two copies equal.

**Names used by the existing dashboards:** they all use the same values under different names. To move one over, rename:

| dash-ui | was |
|---|---|
| `--ok` | `--green` (payout, leaderboard) |
| `--bad` | `--red` (payout, leaderboard), `--hot` (fleet), `--error` (agent-dash) |
| `--warn` | `--amber` (payout, leaderboard) |
| `--teal` | `--running` (agent-dash), the second series colour (payout, balances) |
| `--purple` | `--shell` (agent-dash) |
| `--orange` | `--waiting` (agent-dash) |
| `--blue` | `--busy` (agent-dash), the first series colour (balances) |
| `--pink` | `--ultra` (agent-dash) |
| `--gold` | `--usd` (payout) |
| `--mono` | `--font-mono` (payout, leaderboard) |

## Layout

| class | what |
|---|---|
| `.topbar` | Slim, sticky top bar (static on phones; `.topbar.static-md` is static from 900 px down, for a page whose sidebar stacks on top there). Holds `.brand` (`.mark` logo square, `h1`), `.sub`, `.top-right` (pushed right), `.top-link`, `.live`, `.topstat` (a reading with a `.meter`). |
| `.page` | The content column: 1320 px max, 24 px gutters. `.page.wide` is 1480 px, `.page.narrow` 1000 px. |
| `.page-head`, `.page-title`, `.page-note` | Page heading, 22 px. |
| `.section`, `.section-head`, `.section-title`, `.kicker` | Sections with small uppercase titles. |
| `.shell` > `.sidebar` + `.content` | Sidebar layout. `.shell.collapsed` makes the sidebar a rail of icons; a `[data-toggle-side]` button switches it and it's remembered. Inside: `.side-head`, `.count-badge`, `.nav-item` (`.nav-icon`, `.nav-main` › `.nav-name` + `.nav-sub`, `.nav-meta`; `aria-current="true"` marks the selected item, `"location"` the section being read (`Dash.spy`), `.attn` tints it). Links in groups: `details.nav-group` › `summary.nav-item` + `.nav-list` of `.nav-item`s (`Dash.nav` writes them, and filters and remembers them). |
| `.grid` | Equal columns: `style="--cols:3"`, `.span-2`. One column below 900 px. Panels in a grid of your own: add `grid` to it too, so the panels lose the margin they get when stacked. |
| `.cards` | Auto-filling card grid, `--card-min` (300 px) per card. |
| `.stats` | Auto-fitting stat tiles, `--stat-min` (180 px); two across on a phone (`--stat-min-sm`, 140 px; `100%` for one per row). |
| `.toolbar` | Search, filters and buttons above a table. |
| `.row`, `.vstack`, `.grow`, `.push` | Flex row, vertical stack, fill, push right. |
| `.footer` | Muted small print. |

**Breakpoints:** 900 px (the sidebar goes on top, grids and the hero go to one column, open tables scroll, `.stack-md` tables become cards), 640 px (phones: static top bar, `.hide-sm`, stacked tables, two stats across).

## Components

**Surfaces**
- `.panel`: a section, with `.panel-head` (`h3`, `.read` on the right, or a `.seg`/`.btn` last) and `.panel-note`. `.panel.flush` has no padding.
- `.card`: one of many in `.cards`, with `.card-head`, `.card-title`, `.card-sub` and `.card-foot`.
- `.stat`: `.label`, `.value` (with `small` for a unit) and `.note` (one line; `.note.wrap` may run to two). A `button.stat` can be clicked. `.stats.fixed` puts exactly `--stat-cols` (4) tiles across, two from 900 px down.
- `.hero` and `.big`: the one big number on the page, with `.hero-line` under it.
- `.ring`: an orange ring for something that needs attention. Add a tone to change the colour: `.ring bad`.
- `.banner`: the status line with a big dot. `.active` pulses, so `.banner.active.bad` means an incident is on now. It holds `.badge`, `.banner-title` and `.banner-text`.
- `.callout`: a soft block, or a tinted one with a tone, with a `.callout-title`. `.callout.solid` is coloured text on its own.
- `.kv`: a definition grid. `.facts` is a line of facts with dots between them.
- `.empty`, `.empty.boxed` (dashed) and `.empty-title`: empty states.
- `.skel`, `.skel.wide/.mid/.short`: loading lines.
- `.tabs`: a row of tab buttons over panels (`Dash.tabs` shows one panel at a time). A `.count-badge` in a tab holds a count.
- `.accordion`: `<details>` blocks joined into one box, with a chevron on each `summary`. Give them the same `name` to keep one open at a time.
- `.entries` › `.entry` (`Dash.entries`): a list of things a line or two each: `.entry-lead` (an avatar or icon), `.entry-text` with `.entry-title` and `.entry-sub`, then `.entry-end`. An entry can be an `a` or a `button`. `.entries.wrap` lets long text wrap instead of ending in `…`.
- `Dash.list` writes these entries too, to pick from (`.entries.picks`, with a `.pick-box` each), to put in order (`.entry-grip`), in groups (`.entries-group`, `.entries-head`), in parts (`.entries-foot`) and in a box that scrolls (`.entries-scroll`); a row with a grip or a menu (`.row-dots`) is an `li.entry-line`.
- `.tree` › `.tree-item` › `.tree-row` (`Dash.tree`): things inside things. A row has a `.tree-turn` (the arrow), a `.pick-box` when it can be ticked, `.tree-lead`, `.tree-text` with `.tree-title` and `.tree-sub`, `.tree-end` and `.row-dots`.
- `.board` › `.board-col` › `.board-head` + `.board-zone` › `.board-cards` › `.board-card` (`Dash.board`): cards in columns. A head has a `.board-name` and a `.count-badge` (`.bad` over its limit); a card a `.board-open` (its title), `.board-lead`, `.board-sub`, `.board-end` and `.board-tools`. Columns are at least `--board-col` wide (220 px); where they don't fit it scrolls sideways in itself. `.board-tall` is no taller than `--board-h`, and its columns scroll.
- `.divider`: a line between things, with a word in it if it has one (`<div class="divider">or</div>`; `<hr class="divider">`).
- `.card-media`: a picture across the top of a `.card`.
- `.timeline`: events on a line (`Dash.timeline` builds it), with a dot in each event's tone. The dots stay in high contrast, in their tones. A time still to come counts down ("in 3h 5m").

**Labels**
- `.pill`: a status, usually with a `.dot` (`.dot.pulse`, `.dot.hollow`). `.pill.lg` is the size of the 24 h change.
- `.tag`: a small fact. `.tag.plain` is neutral, `.tag.outline` has a ring instead of a tint. Group them in `.tags`.
- `.rank`: "#2 of 14", in medal colours for the top three (`Dash.rank` builds it).
- `.chip`: a pill with a border. A `button.chip` with `aria-pressed` is a choice. Group them in `.chips`, or `.chips.scroll` for one sideways-scrolling line.
- `.chg` with `.up`, `.down` or `.flat`: a signed change in its colour.
- `.avatar` (`Dash.avatar`): initials in a colour picked from the name, or an `<img>`; `.sm`, `.lg` and `.square`. `.avatars` overlaps a few, with `.extra` for "+3".
- `data-badge="3"` on a button or icon: a count in its corner; `data-badge=""` is a dot. `--badge` changes its colour. The count is decoration: say it in the `aria-label` too ("Messages, 3 new").
- Text utilities: `.muted`, `.faint`, `.strong`, `.sub`, `.mono`, `.num`, `.unit` (a unit after a number: `12.5 <span class="unit">ms</span>`), `.ellipsis`, `.clamp` (`--lines`), `.invisible` (hidden, keeps its space), `kbd`, `code`.

**Controls**
- `.btn`: also `.primary` (text-coloured; `.primary.blue` for a blue one), `.ghost`, `.danger`, `.sm`, `.round` and `.block`. `.btn.busy` spins its icon; `aria-busy="true"` (what `Dash.busy` sets) puts a spinner before the label.
- `.spinner`: a loading ring on its own, `.spinner.lg` a bigger one; a tone colours it (`<span class="spinner blue" role="status" aria-label="Loading"></span>`).
- `.icon-btn`: a 28 px icon button. `aria-expanded` turns its chevron (not on a button that opens a popup, which has `aria-haspopup`); `.danger` turns it red on hover.
- `.link`: a button that looks like a link. `.link.quiet` is muted.
- `.seg`: a segmented control.
  - Buttons with `aria-pressed` are a choice; links with `aria-current="page"` are views.
  - `.seg.lg` is for top-bar view tabs.
  - `.seg.solid` is the bordered look from the payout and leaderboard dashboards.
  - A `<span>` inside a button holds a count.
- `.input`: text, select and textarea. `.input.mono` is for addresses; `.input.sm` and `.input.lg` change its size. `textarea.input.autosize` grows with what is typed, up to `--max-h` (320 px), where the browser supports `field-sizing` (elsewhere it keeps its size).
- `.select` around a `<select class="input">` gives it the kit's arrow (full width inside a `.field`).
- `.input-group`: an input joined to `.affix` text and buttons (`$` · amount · `USD` · Set). It takes `.select` too.
- `.search` wraps an `.input` with an icon `svg` and an optional `.count` (typed text stops 100 px from the right; `--count-w` for a longer count).
- `.field`: a label, an `.input`, then `.hint` or `.err`. `.field.invalid` turns it red. `label.req` adds a star.
- `.field-err` and `.form-error`: what `Dash.form` writes under a box that is in no `.field`, and above the buttons. `<form data-validate>` is checked without code.
- `.unsaved-note`: "Unsaved changes", in a form that `Dash.unsaved` watches; it shows while the form has changes (`form[data-dirty]`). `<form data-unsaved>` is watched without code.
- `.switch`: `<label class="switch"><input type="checkbox"><span class="track"></span> Label</label>`.
- `.checkline`, and `details > summary`. `.checks` stacks checklines (`.checks.across` puts them on one line); give a group of them `role="group"` and an `aria-label`, or put them in a `fieldset`.
- `.choices` › `label.choice`: radios or checkboxes as cards, `<input>` then `.choice-body` (a `b` and a `.hint`). The checked one is outlined. `--choice-min` (200 px) sets how narrow a card can be before they stack.
- `.slider` (`Dash.slider`): a name, `input type="range"` and an `<output>` that dash.js keeps on the value (`data-unit` adds the unit). A tone colours it.
- `.dropzone`: a `<label>` round an `input type="file"`, so a click chooses files and a drop puts them in the input (only the kinds its `accept` allows), with `input` and `change` events as if chosen. The names show in its `.files`.
- `.combo-list` (`Dash.combobox`): suggestions under a text box, narrowing as the reader types; `.combo-option` with a quieter `.combo-sub`, `.combo-empty` when nothing matches.
- `.date-field` (`Dash.datepicker`): a date box with a `.date-btn` that opens a `.popup.calendar` (`.cal-head`, `.cal-title`, `.cal-grid`).
- `.num-field` (`Dash.number`): a number box with a `.btn[data-step="-1"]` and a `.btn[data-step="1"]`; `.num-row` with its `.unit` beside it. `data-peek` on a button shows the password beside it.
- `.tag-box` (`Dash.tagbox`): a box that takes several things (`.tag-list`, `.tag-x`, `.tag-box-in`; `data-full` when there can be no more).
- `.code-field` (`Dash.code`): one box drawn as one per character (`.on` filled, `.at` the one the next character goes into). Up to 10; sizes in `--cell` and `--gap`.
- `.rating` (`Dash.rating`): stars as radio buttons, or shown (`.rating-stars`, `.rating-on`); `.sm`, `.lg`, a tone.
- `.range-field` (`Dash.range`): a slider with two ends (`.range-track`, `.range-label`).
- `.inline-edit` (`Dash.inline`): text that becomes a box when it is pressed (`.inline-form`).
- `.multi` (`Dash.multi`): a `.multi-btn` over a `<select>` that opens a list with a search box (`.multi-pop`, `.multi-list`, `.multi-foot`).
- `.menu`: `<details class="menu"><summary class="btn">Actions</summary><div class="menu-list">…</div></details>`. The list holds buttons and links, `<hr>` and `.menu-label`; a tone on an item colours it (`class="bad"`). `.menu.end` opens leftwards. It closes on a click outside, on Escape (only the menu, inside a dialog too) and once an item is chosen. Inside a sideways-scrolling `.table-wrap` the list gets cut off: there, use `Dash.menu`, which draws the same list above everything.
- `data-tooltip="text"`: a tooltip on hover and keyboard focus, kept inside the window, in an open dialog or popup too. Use it for a word or a line; a `title` is enough for long text.
- `.popup` (`Dash.popup`, `Dash.menu`, `data-popup`): a box beside a button, above everything. Inside it, `.popup-title`, `.popup-text` and `.popup-actions` give a small question or note its shape.

**Navigation and progress**
- `.palette` (`Dash.palette`): a box to find anything and do it: `.palette-item` with a `.palette-name`, a `.palette-sub` and `.keys` (`Dash.keys`), in `.palette-group`s.
- `.crumbs` (`Dash.crumbs`): breadcrumbs, `nav > ol > li`, the last one `aria-current="page"`.
- `.stepper` (`Dash.stepper`): the steps of a task. `li.done`, `li[aria-current="step"]`, `li.failed`; `.stepper.vertical` stacks them, with a `small` line under a name. On a phone only the current step shows its name; screen readers still hear them all.
- `.panes` (`Dash.panes`, `data-panes`): parts with a `.pane-bar` between them; `--panes-h` is how tall. On a phone those side by side are put one below the other.
- `.shell.offcanvas`: up to 900 px the sidebar becomes a drawer over the page. `[data-toggle-side]` opens it there (the same button folds the rail wider than that). While it is open the rest of the page is inert; Escape, a click outside or a link inside closes it, and the focus goes back to the button. `Dash.side.open()` and `.close()` do it from code.
- `.bottom-nav`: links along the bottom of a phone (`a` with an `svg` and a word; `aria-current="page"` on the one you're on). It shows from 640 px down only, and the page gets room for it; it has to be a direct child of `<body>`.
- `.fab`: a round floating button for the page's main action (`btn primary fab`); `.fab.extended` has a label. It sits above a `.bottom-nav`.
- `.progress` (`Dash.progress`): a progress bar; `.indeterminate` runs while the amount isn't known (a steady bar for people who turn motion off); `.lg` is thicker; `.progress-head` is the line above it. `.progress-circle` (`Dash.progressCircle`) is the round one, an SVG.

**Tables**
- `.table` inside a `.panel` has a rounded header strip. Wrap it in `.table-wrap` to make the table its own card.
- Sort headers: `<th aria-sort="descending"><button data-sort="key">` (`Dash.th` writes these). `th.num` and `td.num` align right. A `.unit` in a header isn't uppercased, so ms stays ms.
- `.table.compact`: 8 px between columns instead of 12, for a table with many of them.
- `td.actions` (and `th.actions`): a row's buttons, at the right and as narrow as they are. On a stacked card they sit in its top-right corner; `--actions-w` on the table (96 px) keeps the title clear of them.
- Row states:
  - `tr.marked`: a bar on the left plus a tint, blue unless a tone is added;
  - `tr.dim`: faded, with its text faint and its colours grey (links, buttons, fields and switches keep theirs);
  - `tr.sub`: rows that belong to the one above;
  - `tr.group`: a heading row;
  - `tr.cut`: a dashed cut line;
  - `tr.click`: pointer cursor;
  - `.empty-row`.
- `Dash.table`'s rows to pick and to open write `.row-pick` (the box's cell) and `.row-turn` (the button's) before the cells, `tr.row-picked`, `tr.row-open` and, under an open row, `tr.row-detail` with a `.row-box` in it; the bar for the picked rows is `.table-bar`.
- `.table.stack` turns each row into a small card on phones. Give each `td` a `data-label`; the `td.main` cell is the row's title. Add `.stack-md` to do it from 900 px down instead, for a table too wide for a tablet.
- `.table.sticky` inside `.table-wrap.open` keeps the header under the top bar while the page scrolls.
- `.pager`: `Dash.pager` writes it.

**Logs and data**
- `.log` (`Dash.log`): lines as they come, `.log-line` with `.log-time`, `.log-level`, `.log-source` and `.log-text`; `.log-tools` above, `.log-new` when there are new ones. `--log-h` is how tall it gets.
- `.json` (`Dash.json`): a value to open and close, `.json-part` and `.json-row` with a `.json-key` and a `.json-str`, `.json-num`, `.json-bool` or `.json-null`.

**Devices** (for boards, sensor nodes and small Linux boxes; the page brings the data)
- `.device` (`Dash.device`): a device's card: `.device-head` with `.device-name` (its name and `.device-sub`: kind, model, firmware) and its state, `.device-meta` (signal, battery, `.device-ip`, uptime, last seen), `.device-readings`, `.device-actions`. `data-state` is its state; an offline one's readings are grey.
- `.device-state` (`Dash.deviceState.pill`): online, late or offline from when it was last heard from, changing by itself as time passes; or a state of its own (updating, error, asleep).
- `.signal` (`Dash.signal`): four `.signal-bars`, lit by `data-bars`. `.battery` (`Dash.battery`): a `.battery-body` with its `.battery-level`, and a `.battery-bolt` while it charges.
- `.reading` (`Dash.reading`): a sensor's value with its unit, a `.reading-flag` (High, Too low …) outside its range, a `.reading-scale` with the range on it and a `.reading-mark` at the value, and its age; `[data-stale]` once it is old (`.reading-old`).
- `.pins` › `.pin` (`Dash.pins`): a board's pins: `.pin-n` (its number on a header), `.pin-dot` in the colour of its mode, `.pin-name`, `.pin-label`, `.pin-mode`, `.pin-value`, `.pin-note`. An output that can be set is a `button.pin` (`aria-pressed`); `aria-busy` while it waits, `data-failed` when it didn't take. `.pins[data-header]` is two columns, numbered as on the board.
- `.console` (`Dash.console`): a `.log` (`.console-log`) and a line to send (`.console-send`, `.console-note`).

**Bars and charts** (the builders in dash.js write all of these)
- `.bar`: also `.thin` and `.tinted`. `.meter` is the small top-bar version. `.split` shows parts of a whole. `.share` puts a bar and a percentage side by side.
- `.legend`: `.legend-item` (an `i` swatch, a name and `b` for the value). `.legend.list` puts one per line.
- `.hbars`: a list of horizontal bars. `--hb-label` and `--hb-value` set the column widths.
- `.chart`: a column chart with a value axis.
  - `Dash.bars(points, { read: 'Total 2.1M' })` adds a `.chart-read` line above it: hovering a column shows that column's `title` there, and the text comes back when the pointer leaves.
  - A `.partial` column is the hour still running.
  - A point with `parts: [{ value, tone }]` is a stacked column, the first part at the bottom; pair it with a `Dash.legend`.
  - Inside a `.panel` under 480 px, the `.minor` x labels hide.
- `.donut` beside a `.legend.list`, in `.donut-wrap`.
- `.gauges`, `.gauge`: half-circle gauges.
- `.spark`: a sparkline, with `.spark-labels` under it.
- `.line-chart`: values over time (`Dash.lines` builds it), in the series colours `.series-1` to `.series-4`, which every reader can tell apart in both themes.
- `.lanes`: the fleet dashboard's timeline; `Dash.lanes` builds it. By hand: `.lane-label`, then a `.lane` with `.span` (a run) and `.mark` (an event) placed with `left:%`, then a `.lane-axis`. Axis labels with `.minor` hide on phones, where they would run into each other; `.major` ones are bold; `.start` begins at the left edge and `.end` ends at the right. A mark's `title` reaches only a mouse, so give each `.lane` `role="img"` and an `aria-label` saying what it shows (`Dash.lanes` does). In high contrast the lane and its runs get outlines and the marks stay solid.
- `.heat` › `.heatmap` (`Dash.heatmap`) and `.days` (`Dash.days`): how much, in a grid or a square per day; `data-l` is the step, 0 to 5 (empty: a gap). `.heat.shown` has the values in it, on paler shades. The steps are `--heat-1` to `--heat-5` and `--heat-end`.

**Feedback**
- `.toast` (`Dash.toast`): a short message at the bottom; with an action (`Undo`) it has a button. Toasts and notices show above an open dialog, inside it.
- `.notices` › `.notice` (`Dash.notify`): an alert in the corner that stays.
- `<dialog class="dialog">`: centred. Use `.dialog-body`, `.hint` and `.dialog-actions`.
- `<dialog class="drawer">`: from the right. Use `.drawer-body` and `.drawer-head`. Open either with `el.showModal()`. `[data-dismiss]`, Escape or a click on the backdrop closes it. For a question, `Dash.confirm`, `Dash.ask` and `Dash.dialog` build one on the spot. A click on the backdrop closes it only when the press started there too, so selecting text in a field and letting go outside keeps it open.
- `<dialog class="modal">` (`Dash.modal`): a head with the title and ×, a `.modal-body` that scrolls when long, and a `.modal-foot` with the buttons. `data-size` is `sm` (400 px), `md` (560), `lg` (760), `xl` (1040) or `full`; `data-drawer` puts it on the right, full height.
- `.live` with `data-state="on|stale|off|connecting"`: the connection status (the dot pulses while connecting).
- `.flash`: highlights a value that just changed.
- `.ip`: a blurred IP address (`Dash.maskIps`).
- `.private`: the blurred stand-in of a value the reader has hidden (`Dash.mask`); `<input data-private>` shows dots then, until it is clicked or typed in.
- `.login-page` on `<body>`, then `form.login` with `.lead` and `.note`: the sign-in page.

## dash.js

Builders return HTML strings, with every value escaped. Put them in with `innerHTML`, and handle clicks with one listener on a parent (`Dash.on`). Times are in milliseconds. Missing numbers print as `—`.

| | |
|---|---|
| `Dash.$(id)`, `Dash.esc(s)`, `Dash.on(parent, type, selector, fn)` | element by id; HTML escaping; one delegated listener (`fn(event, matchedEl)`) |
| `Dash.store.get(key, fallback)` / `.set(key, value)` | JSON in localStorage that never throws |
| `Dash.fmt.num(n, d)`, `.int`, `.compact` | `1,234.50`, `1,234,567`, `2.5` / `950` / `1.2k` / `15k` / `3.4M` |
| `Dash.fmt.usd(n, d?)`, `.pct(n, d)`, `.share(n)` | `$1,235` from $100, `$12.35` below; `12.3%`; `100%` / `12%` / `1.5%` / `<0.1%` |
| `Dash.fmt.amount(n, d=4)`, `.signed(n, d=4)`, `.signedUsd(n, d?)`, `.dir(n, eps)` | `<0.0001`; `+1.2345` / `−0.0100` / `0`; `+$733` (`+$732.60` with `d` 2); `'up'` / `'down'` / `'flat'` |
| `Dash.fmt.dur(ms)`, `.span(ms)`, `.ago(t)` | `3h 5m`; `2.7 h`; `just now` / `40 s ago` / `12 min ago` / `2.5 h ago` / `3 d ago` |
| `Dash.fmt.clock(t)`, `.when(t)`, `.utc(t)` | `14:05`; `Nov 21, 14:05`; `Nov 21, 02:22 UTC` (ms, Date or ISO string) |
| `Dash.fmt.date(t, { utc })`, `.time(t, { seconds, utc })`, `.until(t)` | `Nov 21` (`Nov 21, 2025` in another year); `14:05:09`; `in 3h 5m` / `now`. `date` and `time` read `t` as `Dash.time` does; the older `clock`, `when` and `utc` still read text the browser's way |
| `Dash.time(x, { seconds })` | milliseconds from what a server sends: ms, a Date, ISO text (no zone = UTC), an HTTP date, or seconds with `seconds: true`; `NaN` for anything else |
| `Dash.ago(t)`, `Dash.until(t)` | `<time>` that keeps itself current (`12 min ago`, `in 3h 5m`; updated every 15 s), the full time as its tooltip |
| `Dash.fmt.short(s, 6, 6)`, `.plural(n, word)` | `acct_7…k2m9xq`; `23 servers` |
| `Dash.tone(v, { 75: 'warn', 90: 'bad' }, base, { below })` | the tone of the highest threshold reached (`base`, `'ok'`, below them); `below: true` when lower is worse; `''` for no value |
| `Dash.sum(rows, key)`, `Dash.groupBy(rows, key)` | a column's total (blanks count 0); rows by a key, in first-seen order (`key` may be a function) |
| `Dash.match(row, query, fields)` | true when every word of the query is in one of the fields (any case) |
| `Dash.csv(rows, columns)`, `Dash.download(name, content)` | rows as CSV (formula-looking text gets a leading `'`; text that is just a number, like `-3`, stays a number); hand the reader a file |
| `Dash.pill(text, tone)`, `Dash.tag(text, tone)`, `Dash.chg(v, text, { eps, title })`, `Dash.rank(pos, of)` | small labels (`eps`: a change this small is flat) |
| `Dash.stat(label, value, { unit, note, tone, title })` | a stat tile; `tone` colours the value |
| `Dash.copyButton(text, label, { quiet })` | a Copy button; it still says "Copied ✓" if a refresh redraws it in that moment; `quiet`: no toast |
| `Dash.sortBy(rows, key or fn, 'asc'/'desc')` | sorted copy: numbers as numbers, text by locale (`web-2` before `web-10`), blanks last both ways |
| `Dash.sorter({ key, dir, store, firstDir })` | sort state: `.toggle(key)` flips or switches, `.apply(rows, getters)`, remembered under `store` |
| `Dash.th(label, key, sort, { num, title, cls, unit, mark })` | a sortable header cell; `unit: 'ms'` after the label; `mark: false` for a second column with the same sort key; `key` null for a plain header |
| `Dash.paginate(rows, page, perPage)`, `Dash.pager(p, { noun, sizes })`, `Dash.pageItems(page, pages)` | one page of rows; the pager (`[data-page]` clicks, `[data-per-page]` changes) |
| `Dash.table(el, { columns, rows, sort, perPage, sizes, noun, key, rowClass, empty, cls, wrap, onRow, filter, select, expand, rowLabel })` | a whole table from its columns (below); `.update(rows)`, `.filter(fn)`, `.count`, `.csv(rows)`, `.download(name, rows)`, `.goto(page)`, `.sort`, `.selected`, `.select(keys)`, `.expanded`, `.expand(key)` |
| `Dash.bar(frac, tone)`, `Dash.meter(frac, tone)`, `Dash.split(parts)`, `Dash.legend(items, { list, button })` | bars and legends (`parts`/`items`: `{ value, tone, label }`) |
| `Dash.hbars(rows, { max, format, button })` | `{ label, value, tone, text, key }` per row |
| `Dash.bars(points, { height, ticks, labelEvery, minorEvery, format, max, read })` | column chart, `{ label, value, tone, title, partial }` per column, or `parts: [{ value, tone }]` for a stacked one; `read`: a readout line for the hovered column |
| `Dash.timeline(items, { empty })` | `{ title, time, text, tone }` per event; `time` as `Dash.time` reads it shows as "12 min ago", other text as it is |
| `Dash.applyStyles(el)` | with `Dash.config.csp`: sets the builders' sizes in `el` (the page by default) at once (see *Pages with a strict style policy* below) |
| `Dash.lines(el, series, { label, from, to, min, max, height, ticks, format, yFormat, when, area, gap, refs, private, empty })` | a line chart over time (`.line-chart`): series `{ label, points: [[time, value]], tone, dashed, area, gap }` on one axis, a crosshair with every value for the mouse, a finger and the arrow keys, limits across (`refs`), gaps where a value is `null`. `.update()`, `.csv()`, `.download()` |
| `Dash.lanes(el, rows, { from, to, ticks, axis, nouns, labelWidth, empty })` | lanes on a time axis (`.lanes`), `{ label, sub, spans: [{ from, to, tone, title }], marks: [{ at, tone, title }], say }` per row. The range is the last 24 h unless given; a span with no `to` is still going. It cuts spans at the edges and leaves out what is outside; titles (or the times) are tooltips; each lane gets a spoken summary (`say` to write your own, `nouns` to name what it counts). The axis has `ticks` parts (4), labelled with `axis(t, i, n)` or the clock, "−54 h" or dates. It places everything through the CSSOM, so it works under a strict `style-src` CSP. `el` can be the page's own `.lanes` box. `Dash.lanes.html(rows, options)` is the markup alone, and `Dash.lanes.place(el)` places it once it is in the page |
| `Dash.heatmap({ rows, cols, values, label, min, max, format, show, every, tone, legend })` | HTML: a table with a shade per cell and a legend; `null` is a gap |
| `Dash.days(points, { weeks, to, label, noun, tone, max, first, format })` | HTML: a square per day, a column per week; points are `{ date, value }` or `{ t, value }` |
| `Dash.donut(segments, { center, sub })`, `Dash.gauge(frac, { name, sub, tone })`, `Dash.spark(values, { tone, height, area, labels })` | donut; gauge (ok → warn at 0.7 → bad at 0.9 unless a tone is given); sparkline |
| `Dash.crumbs(items, { label })` | breadcrumbs: items are `{ label, href }` or text; the last is where the reader is. An `href` that would run script becomes `#` |
| `Dash.stepper(steps, current, { vertical, tone, label })` | steps as text or `{ label, sub, failed }`; those before `current` are done (screen readers hear ", done"); `current` past the last means all are |
| `Dash.avatar(name, { src, tone, size, square, title })`, `Dash.avatars(people, { max, size, label })` | initials in a colour from the name (the same name always gets the same one), or a picture (a `data:image/` one too); a few overlapping and "+3" |
| `Dash.progress(frac, { tone, label, value, lg, title })`, `Dash.progressCircle(frac, { tone, size, text, label, title })` | a bar or a circle at `frac` (0 to 1), `role="progressbar"` with its value; `null` for one that runs until the amount is known |
| `Dash.slider({ label, name, id, min, max, step, value, unit, tone, disabled })` | a range input with its value beside it |
| `Dash.entries(rows, { title, sub, lead, end, href, button, key, wrap, empty, label })` | a list: `title` and `sub` are keys or functions (escaped), `lead` and `end` return HTML, `href(row)` makes links, `button: true` buttons with `data-key` |
| `Dash.side.open()`, `.close()` | the `.shell.offcanvas` drawer from code; `open` returns `false` wider than 900 px, where there is no drawer |
| `Dash.nav(el, items, { current, store, onPick })` | a sidebar's links in groups that open and close: `{ label, href or key, sub, icon, meta, badge, tone }`, `{ heading }`, `{ label, items }`. `.filter(text)`, `.current(key)`, `.update(items)`; without items it takes the links already there. `Dash.nav.html(items, { current })` gives the HTML, in Node too |
| `Dash.spy(el, { offset, onChange })` | marks the link to the section being read (`aria-current="location"`) and keeps it in view |
| `Dash.list(el, { rows, title, sub, lead, end, select, reorder, group, more, load, height, menu })` | a list that is looked after: picking one or many, dragging into order, groups, a menu per row, rows in parts (below) |
| `Dash.tree(el, { items, title, sub, lead, end, open, select, load, menu, store })` | a tree: keys, ticking a branch ticks what is in it, a filter, branches that load as they open (below) |
| `Dash.board(el, { columns, cards, column, title, sub, lead, end, can, onMove, onPick, onAdd, menu, height })` | a kanban board: cards in columns, moved by mouse, finger, arrow keys or a menu; limits, a filter, moves that can't be saved go back (below) |
| `Dash.maskIps(text)`, `Dash.hideIps(text)` | blur IPv4 addresses (a click shows every copy of that address); `(IP hidden)` for tooltips |
| `Dash.mask(text, { html, as, label })`, `Dash.mask.text(text, as)` | a value, or its stand-in while the reader hides values (the real one isn't in the page then); `.text` for titles, labels and toasts |
| `Dash.privacy.on`, `.set(on)`, `.toggle()`, `.onChange(fn)`, `.button(noun)` | whether values are hidden (remembered, and followed across tabs), and the eye that hides them; `<button class="icon-btn" data-privacy="balances">` is an eye too |
| `Dash.copy(text)` | clipboard with the old fallback for plain-HTTP pages; returns true/false |
| `Dash.toast(msg, { tone, ms, action, onAction })` | short message; with `action: 'Undo'` it has a button and stays 6 s |
| `Dash.notify({ key, title, status, text, tone, onClick, ms, max })`, `Dash.notify.dismiss(key)` | alert in the corner |
| `Dash.api(url, { method, json, etag, headers })` | fetch JSON. Errors carry `.status` and the server's `{ error }` text. A 401 goes to `Dash.config.loginUrl` when set. `etag: true` reuses the last body on a 304. |
| `Dash.poll(fn, ms, { hiddenMs, live, staleAfter })` | run now and every `ms`, one at a time, again as soon as the tab is visible; `.now()`, `.stop()`. `live`: the id of a `.live` status it keeps right (stale after `staleAfter`, 3 × `ms`) |
| `Dash.render(el, html, { force })` | refresh a part of the page without losing the reader's place (above); true when it wrote |
| `Dash.socket(path, { onMessage, onState, retryMs })` | WebSocket that reconnects; close code 1008 goes to the login page |
| `Dash.live(el, 'on'/'stale'/'off', text, title)` | the connection status |
| `Dash.seg(el, { value, store, onChange })` | a `.seg` or `.chips` as one choice (`data-value` buttons); `.value`, `.set(v)`. Reads a saved number or plain string too |
| `Dash.tabs(el, { value, store, hash, panels, onChange })` | a `.tabs` row: shows the `[data-tab]` panel of the chosen button; `hash: 'view'` keeps it in the address (`#view=list`); arrow keys move |
| `Dash.search(input, { onChange, debounce, key, store })` | a search box: `onChange(query)` once typing pauses, Escape clears, `/` jumps to it; `.count(shown, total)` fills its `.count`. With `store`, a remembered query is put back and `onChange` runs with it right after (on the next tick) |
| `Dash.palette({ items, key, recent, placeholder, label, empty, max, onPick })` | a box to find anything and do it. Items `{ label, sub, group, icon, keys, words, tone, disabled }` with `href` or `run(item)`, as a list or `(query) => list` (or a promise). Returns `{ open(query), close(), isOpen, update(items), stop() }` |
| `Dash.keys('mod+k')` | HTML: a shortcut as key caps (`'g then s'`) |
| `Dash.log(el, { lines, height, max, time, wrap, tools, live, filter, label })` | lines as they come, at the end until the reader scrolls up. Returns `{ add(x), clear(), filter(q), wrap(on), end(), text, lines, count, destroy() }` |
| `Dash.device(d, { readings, actions, body, staleAfter, offlineAfter, signal, heading })` | a device's card from `{ id, name, kind, model, firmware, ip, lastSeen, state, signal, battery, charging, uptime }` (uptime in seconds); each part only when it is given |
| `Dash.deviceState(d, { staleAfter, offlineAfter, now })`, `.pill(d, …)`, `.text` | `'online'` (heard from within `staleAfter`, 1 min), `'late'` (within `offlineAfter`, 5 min), `'offline'`, `'unknown'`, or `d.state`; the pill; the words |
| `Dash.signal(v, { unit, scale, text, label })` | four bars: dBm by `scale` (`[-55, -67, -80, -90]`, Wi-Fi), or `unit: '%'`; `text: true` shows the number |
| `Dash.battery(v, { charging, low, critical, text, label })` | a battery filled to `v` %, warn at `low` (20), bad at `critical` (10) |
| `Dash.reading(v, { label, unit, digits, warn, bad, tone, min, max, at, staleAfter, note, size })` | a sensor's value. `warn` and `bad` are `[low, high]` (`null`: no limit), `min`/`max` draw a scale, `at` (when it was read) shows its age and makes it old after `staleAfter` (2 min) |
| `Dash.pins(el, { pins, columns, numbers, onSet, timeout, label })` | a board's pins `{ name, label, mode, value, unit, digits }`; outputs are buttons when there is `onSet(pin, value)`. Returns `{ update(pins), pins, waiting, destroy() }` |
| `Dash.console(el, { onSend, lines, eol, echo, history, idle, maxLine, max, height, tools, time, ready, note, label, placeholder })` | a serial-style console. Returns `{ write(text or bytes), add(lines), clear(), ready(on, note), isReady, sent, log, focus(), destroy() }` |
| `Dash.serial({ baudRate, filters, signals, port, maxLine, onData, onLine, onState })` | a board on USB through Web Serial. Returns `{ open({ ask }), close(), send(text or bytes), state, port, supported }`; `open()` from a click |
| `Dash.mqtt(url, { clientId, username, password, keepAlive, clean, maxMessage, live, onState, onError })` | MQTT 3.1.1 over a WebSocket, QoS 0. Returns `{ subscribe(filter, fn) → off, publish(topic, payload, { retain }), close(), state, clientId, topics }` |
| `Dash.mqtt.match(filter, topic)` | whether an MQTT filter (`+`, `#`) takes a topic |
| `Dash.json(el, value, { open, copy, label })`, `Dash.json.html(value, { open, max })` | what a value is made of. Returns `{ set(value), open(levels), value, destroy() }` |
| `Dash.panes(el, { sizes, min, vertical, height, store, label, onChange })` | parts with a bar between them that can be moved (or `data-panes`, `data-sizes`, `data-min`, `data-vertical`). Returns `{ sizes, set(list), reset(), destroy() }` |
| `Dash.key(combo, fn, { inInputs })` | a shortcut (`'/'`, `'g'`, `'mod+k'`, `'shift+?'`) that stays quiet while the reader types; returns a remover |
| `Dash.hash.get(key)`, `.set({ key: value }, { push })`, `.on(fn)`, `.parse`, `.format` | the part of the address after `#` as settings (`#view=list&id=7`); `null` removes a key |
| `Dash.form(form, { rules, onSubmit, unsaved })` | says what is wrong under each field (below) |
| `Dash.unsaved(form, { onChange })`, `Dash.unsaved.leave(within)` | asks before changes in a form are lost: leaving the page, closing a dialog (below) |
| `Dash.dialog({ title, text, body, actions, cancel, drawer, focus, rules })` | a dialog made on the spot; resolves `{ value, fields }` (`value` null when cancelled; `fields`: the named inputs in `body`). With `rules`, `Dash.form` checks it before it closes |
| `Dash.confirm(text, { title, ok, cancel, tone, anchor })`, `Dash.ask(title, { value, placeholder, type, required, check })` | yes/no (Cancel has the focus; `tone: 'bad'` for a red button; `anchor`: ask in a popup beside that button instead); one line of text or null |
| `Dash.alert(text, { title, ok, tone })` | a message with one button; resolves once it is read |
| `Dash.modal({ title, text, body, actions, cancel, size, drawer, dismissable, focus, rules, unsaved, onAction, onClose })` | a modal you keep a handle on (below) |
| `Dash.popup(anchor, content, { placement, align, width, cls, label, focus, onClose })` | a box beside an element or at a point (below); calling it again for the same element closes it |
| `Dash.menu(anchor, items, { placement, align, label })` | a menu beside a button, or at the pointer for a right-click; resolves to the chosen value or null (below) |
| `Dash.combobox(input, { options, onPick, strict, minChars, max, empty, debounce, label })` | suggestions for a text box: `options` are strings, `{ value, label, sub }`, or a function `(query) => list` (or a promise of one) for a server search, whose late answers are dropped. Arrows, Enter, a click; Escape closes only the list; `strict: true` allows only a suggestion (or an empty box). Returns `{ value, set(value), close(), destroy() }`; `value` is the pick while the box still shows it, else null |
| `Dash.datepicker(input, { min, max, onPick, firstDay, label })` | a calendar for a `YYYY-MM-DD` box: arrows by day and week, Home/End, PageUp/PageDown by month (Shift: year); days outside `min`/`max` can't be picked; a typed day that doesn't exist is `aria-invalid`. `firstDay` 1 = Monday (0 = Sunday). Returns `{ value, set(day), open(), close(), destroy() }` |
| `Dash.number({ label, name, min, max, step, value, unit, hint, required, disabled })` | HTML: a number box with − and + beside it; held, they go on, and each is off at its end |
| `Dash.tagbox(input, { value, options, max, strict, allow, onChange, noun })` | a box that takes several things: Enter, a comma or a paste adds, Backspace or the × takes away; `options` as for a combobox; one field of the input's name per tag. Returns `{ value, set(list), add(text), remove(text), destroy() }` |
| `Dash.multi(select, { noun, placeholder, search, width, label })` | a button over a `<select>` (also `multiple`) that opens a list with a search box; the select stays the field. Returns `{ open(), close(), update(), destroy() }` |
| `Dash.code({ label, name, length, letters, submit, required })` | HTML: a box for a code, drawn as one per character; `dash:code` fires once it is full |
| `Dash.rating({ name, value, max, label, readonly, text, size, tone })` | HTML: stars to give, or (readonly) shown, parts of a star too |
| `Dash.range({ label, name, min, max, step, from, to, unit })` | HTML: a slider with two ends, `name_from` and `name_to` |
| `Dash.inline(el, { value, type, options, attrs, check, format, empty, label, onSave })` | text that becomes a box when it is pressed; a save that fails keeps it open and says why. Returns `{ value, set(value), edit(), cancel(), destroy() }` |
| `Dash.busy(button, work)` | the button is disabled with a spinner until `work` (a function or a promise) is done; returns its result |
| `Dash.place(rect, size, view, { placement, align, offset })` | where a box goes beside a rectangle, flipped and kept inside the window (what `Dash.popup` uses) |
| `Dash.theme.get/set/current()`, `Dash.color(name)` | light/dark; a token's current value (for a canvas) |
| `Dash.flash(el)` | highlight a change |

**Attributes that work with no code:**
- `data-copy="text"`: copies the text, toasts "Copied" (not with `data-quiet`), and the button says "Copied ✓" for a moment.
- `data-theme-set`: switches light, dark or system.
- `data-toggle-side`: collapses or expands the sidebar, then fires `dash:side` on `document` (`e.detail.collapsed`) for a page that lays out by it.
- `data-dismiss`: closes the popup, dialog or drawer it's in (the innermost), or removes the notice.
- `data-popup="id"`: opens the content of `<template id="id">` (or of any element with that id) in a popup beside the button; a second click closes it.
- `data-tooltip="text"`: a tooltip on hover and keyboard focus.
- `<details class="menu">`: closes on a click outside, on Escape and once an item is chosen.
- `.ip`: click or Enter shows that IP address everywhere on the page.

`Dash.config` holds `loginUrl` (null), `themeKey` (`'dash.theme'`), `sideKey` (`'dash.side'`), `privacyKey` (`'dash.private'`) and `csp` (false, below).

**Pages with a strict style policy.** A page served with `Content-Security-Policy: style-src 'self'` (no `'unsafe-inline'`) drops every `style=""` in markup, and the builders that size things write sizes that way: `Dash.bar`, `Dash.meter`, `Dash.split`, `Dash.hbars`, `Dash.bars`, `Dash.lines`, `Dash.spark` and `Dash.progress`. On such a page, set `Dash.config.csp = true` before drawing anything:

- The builders then write their numbers as `data-css-*` attributes instead. The kit sets them through the CSSOM, which the policy allows. It does this at once wherever the kit puts markup in (`Dash.render`, popups, modals, dialogs), and before the next paint for markup the page puts in itself.
- Only numbers are set, only on the kit's own pieces (a `.bar`'s fill, a chart's columns, and so on), so other markup can't use it to style anything.
- `Dash.applyStyles(el)` sets them at once, for a page that measures right after putting markup in.
- `Dash.lanes`, `Dash.log`, `Dash.json`, `Dash.panes`, `Dash.board`, `Dash.palette`, `Dash.heatmap` and `Dash.days` work under the policy either way. The kit's own tooltips and popups always do.
- With `csp` off (the default), the builders write `style=""` exactly as before.

**`Dash.table` columns.** Each column is `{ key, label }` plus what it needs:
- `num: true` aligns it right; `unit`, `title` and `cls` as for `Dash.th`; `main: true` makes it the card title on a phone;
- `value: (row) => …` when what it shows and sorts by isn't `row[key]`;
- `format: (value, row) => text` for text (escaped), or `html: (row) => markup` for a builder's output (`Dash.pill`, `Dash.ago`, …);
- `private: true` for a column the reader can hide with the rest (`Dash.privacy`), or the stand-in's text.
- `sort: false` for a column that doesn't sort; `firstDir: 'asc'` for one whose first click should sort up (names, latency).

**Rows to pick and rows that open.** Both need `key`, and keep by it through a refresh, sorting, paging and a search.

- `select: true`, or `{ can, actions: [{ label, tone, primary, run: (rows, table) => … }], onChange }`: a box on every row (Shift-click for a range), one in the header for this page, and a bar with the count and the actions. The count says how many aren't on this page; an action gets those too.
- `expand: (row, box) => markup` (or an element, a promise of either, or nothing when it draws in `box`), or `{ draw, can, one }`: a button that opens a row's details. `box` is the same element until the row closes, so a chart or a table in it keeps its place; what the reader changed in markup stays when it is drawn anew (fields with an `id`, a `data-key` or a `name` of their own). A promise is asked for when the row opens, not on every update.
- `rowLabel: (row) => text` names a row for a screen reader (the `main` column's text by default).

**`Dash.list` and `Dash.tree`.** Both take `title` and `sub` as fields or functions (escaped), `lead(row)` and `end(row)` as HTML, a `key` (`id`), `select: 'one' | 'many'` with `selected`, `can(row)` and `onSelect(row or rows)`, `onPick(row, event)`, and `menu(row)` with `onMenu(value, row)` for a row's own menu (its ⋯ button, a right click, Shift+F10).

```js
const rules = Dash.list('rules', {
  rows, reorder: true,                                       // grips: drag, arrow keys, or a menu of moves
  onMove: (all, { row, from, to }) => save(all),             // a rejection, or false, puts the row back and says so
});
const servers = Dash.list('servers', { rows, select: 'many', group: 'region', height: 300, onSelect: (picked) => { … } });
const events = Dash.list('events', { more: 20, load: (from) => Dash.api('/api/events?from=' + from) });

const files = Dash.tree('files', {
  items: [{ id: 'src', title: 'src', items: [{ id: 'app', title: 'app.js' }] }, { id: 'logs', title: 'logs', items: true }],
  load: (row) => Dash.api('/api/files/' + row.id),           // for a row whose items are true, when it is first opened
  store: 'files', open: 1, onPick: (row) => { … },
});
Dash.search('find', { onChange: (q) => files.filter(q) });   // shows what has the words, inside what it is in
```

- A list: Space or a click picks, Shift picks a range, Ctrl+A (⌘A) all; Alt with an arrow moves a row. `.update(rows)`, `.selected`, `.select(keys)`, `.filter(text or test)`, `.move(key, place)`, `.reload()`, `.destroy()`. An update during a drag or a save waits until it is over; one from before the move doesn't undo it.
- A tree: the arrow keys, Home, End, `*`, Enter, Space and the first letters, as in any tree. `select: 'many'` gives ticked leaves; a branch is ticked when all of it is. `.update(items)`, `.filter(text or test)`, `.expand(keys, on)` (`true`, `false` for all), `.reveal(key)`, `.reload(key)`, `.select(keys)`, `.destroy()`.
- A refresh keeps what is picked and open, the focus and the scroll. A control of your own inside a row (a link, a button) keeps its click to itself.

**`Dash.board`.** `columns` are `{ id, title, tone, limit, empty, add }`, `column` is the field of a card that says which one it is in, and `title`, `sub`, `lead`, `end`, `key`, `href`, `menu`, `onMenu` and `filter` are as in `Dash.list`.

```js
const work = Dash.board('work', {
  columns: [{ id: 'todo', title: 'To do' }, { id: 'doing', title: 'Doing', limit: 3, tone: 'blue' }, { id: 'done', title: 'Done', tone: 'ok' }],
  cards, column: 'state', title: 'name',
  can: (card, to) => to !== 'done' || card.checked,          // the other columns fade while it is dragged
  onMove: (all, { card, from, to, index }) => Dash.api('/api/cards/' + card.id, { json: { state: to, index } }),
  onPick: (card) => open(card), onAdd: (column) => add(column.id),
});
```

- A card is moved by mouse (anywhere on it) or finger (its grip), with the arrow keys on its grip, or from the grip's menu. Escape calls a drag off. `move: false`, or a function of the card, keeps it where it is.
- Moves show at once and are saved one after another. One that rejects, or gives `false`, goes back, and so does what was moved after it. An update that comes in between waits; one from before the move doesn't undo it.
- `.update(cards)`, `.cards`, `.columns(list)`, `.filter(text or test)`, `.count`, `.move(key, column, index)` (a promise of whether it stays there), `.redraw()`, `.destroy()`.

**Devices.** None of these talks to a device: the page fetches, polls or listens, and draws (see the docs' [Talking to devices](docs/devices.html#talking)). Times (`lastSeen`, a reading's `at`) are ms, ISO text, or Unix seconds (a number below 10¹¹), as many devices send them.

```js
const draw = (list) => Dash.render('fleet', list.map((d) => Dash.device(d, {
  readings: [{ label: 'Air', value: d.air, unit: '°C', warn: [5, 26], bad: [0, 32], min: -10, max: 40, at: d.lastSeen }],
})).join(''));
Dash.poll(() => Dash.api('/api/devices').then(draw), 5000, { live: 'live' });

const pins = Dash.pins('pins', {
  pins: [{ name: 'PA5', mode: 'out', label: 'LED', value: 1 }, { name: 'PA0', mode: 'analog', value: 2.51, unit: 'V' }],
  onSet: (pin, value) => Dash.api(`/api/pins/${pin.name}`, { json: { value } }),   // shows only what the device confirms
});
const term = Dash.console('term', { onSend: (line) => port.send(line) });         // Enter sends the line and '\n'
port.onData = (bytes) => term.write(bytes);                                     // lines are cut where they end
```

- `Dash.pins`: a press calls `onSet` with the other value and waits; what it gives back is the value (nothing, or an object such as the server's whole answer: as asked), and so is new data through `.update(pins)`. A refusal, or no answer within `timeout` (10 s), marks the pin Failed and keeps its value; a second press meanwhile does nothing.
- `Dash.console`: `.write` takes text or bytes (UTF-8, cut anywhere). A line shows when it ends (`\n`, `\r\n`, `\r`), a prompt after `idle` ms (300) of quiet; control characters, a window's title and lines that only move the cursor are left out, colours show; `maxLine` (4096) cuts a long one. ↑ and ↓ bring back what was sent; `.ready(false, 'Not connected')` holds sending.
- Not tried on a real device yet: all of it is checked against made-up data in a browser.

**Talking to devices.** A board on USB, MQTT, and a Linux box (1.20). None has met a real device or a real broker yet: `Dash.serial` was tried against a strict stand-in for the browser's serial ports, `Dash.mqtt` against a broker written for the tests (`test/mqtt-broker.mjs`), its packets compared byte for byte with the MQTT 3.1.1 layouts.

```js
const term = Dash.console('term', { onSend: (line) => board.send(line), ready: false });
const board = Dash.serial({
  baudRate: 115200,
  onData: (bytes) => term.write(bytes),                            // as it comes
  onLine: (text, value) => value && draw(value),                   // a line at a time; value: it read as JSON
  onState: (state, why) => term.ready(state === 'open', why),      // 'closed', 'opening', 'open', 'unavailable'
});
connect.onclick = () => board.open();                              // the browser asks which port, only in a click

const mq = Dash.mqtt('wss://broker.example.org:8884/mqtt', { username: 'dash', password, live: 'live' });
const off = mq.subscribe('greenhouse/+/air', (text, topic, msg) => show(topic, msg.value));
mq.publish('greenhouse/fan/set', 'on');                            // false when not connected: QoS 0 keeps nothing
```

- `Dash.serial`: Web Serial is in Chrome, Edge and Opera on a computer, on https or localhost; elsewhere `open()` gives `false` and says why (`onState('unavailable', why)`). Once chosen, a port opens again with no question, unless it went away or wouldn't open (then it asks again); `open({ ask: false })` takes one allowed before. To let the reader choose another port, make a new `Dash.serial`. A board that is unplugged closes it ("The device went away"). Many boards reset when a port opens: `signals: { dataTerminalReady: false }` sets them right after.
- `Dash.mqtt`: `+` is one level, `#` the rest and the level above; neither takes `$` topics. After a drop it connects again (1 s, then up to 30 s) under a new client id, and subscribes again; not after a wrong password. A quiet line is pinged (`keepAlive`, 60 s). A message over `maxMessage` (1 MiB) is left out. Mosquitto takes WebSockets with `listener 9001` and `protocol websockets`.
- A Linux box: `python3 examples/agent.py` answers `GET /status` (name, model, system, uptime, CPU, load, memory, disk, temperatures, network) and serves `examples/linux.html`. It binds to 127.0.0.1; `--host 0.0.0.0 --token …` for other machines, `--cors <origin>` for a page served elsewhere. It reads `/proc` and `/sys` and changes nothing.
- An ESP32's own page: `examples/esp32/esp32.ino` sends `page.h` (the page with the small kit in it, gzipped: about 45 KB) at `GET /` with `Content-Encoding: gzip`, and JSON at `GET /status` (name, model, firmware, sdk, ip, rssi, uptime, heap `{ free, min, total }`, readings `[{ label, value, unit }]`). It only reads. Written for arduino-esp32 4.0.0, not compiled here nor run on a board
- **The small kit** (`small/dash.css`, `small/dash.js`, about 19 KB and 24 KB gzipped): `Dash.esc`, `isNum`, `$`, `on`, `store`, `time`, `fmt`, `pill`, `tag`, `chg`, `stat`, `ago`, `until`, `tone`, `render`, `api`, `poll`, `live`, `toast`, `copy`, `theme`, `lines`, `spark`, `gauge`, `bar`, `meter`, `deviceState`, `signal`, `battery`, `reading`, `device`, `pins` and what they use, working as in the whole kit; later versions keep them, and the page wiring for the theme, hidden values, copy buttons, tooltips, menus, popups, a page's own dialog and the sidebar. Not tables, lists, trees, forms, boards, `Dash.dialog`, the dashboard tools, `Dash.serial` or `Dash.mqtt`. Made by `node tools/small.mjs` (`--why` says why each piece is in); don't edit it

**`Dash.form`.** What is wrong with a form shows under its fields, instead of in the browser's bubbles.

```js
const form = Dash.form('account', {
  rules: {
    name: (text) => /\s/.test(text) && 'Leave out the spaces.',                 // a text is the problem, anything else is fine
    again: (text, all) => text !== all.password && 'The passwords differ.',      // all: the other fields' values
    handle: async (text) => (await taken(text)) && 'That handle is taken.',      // asked once the reader leaves the field
    '': (all) => all.from > all.to && 'The start is after the end.',             // the form as a whole
  },
  onSubmit: async (values) => { await Dash.api('/api/accounts', { method: 'POST', json: values }); },
});
```

- The fields' own checks count first (`required`, `type`, `minlength`, `pattern` with its `title`, `min`, `max`, `step`, `setCustomValidity`; also the date picker's and a `strict` combobox's). A list of rules is run in order; rules run on empty fields too.
- Nothing shows at the start. A field is checked once it is left changed; what it says goes as soon as it is put right. Submitting checks all, goes to the first problem (in a closed `details` or another tab too) and sends nothing.
- `onSubmit(values, form, button)` runs with the button busy. An error it throws shows above the buttons; with `errors: { name: 'text' }` on it or on its `body` (as `Dash.api`'s have), on those fields until they are changed. Without `onSubmit` the form goes on as it would, and the page's own `submit` listener hears only of a right one.
- `values()`: text as typed, numbers as numbers (`null` when empty), one checkbox as `true` or `false`, several of a name (or a name ending in `[]`) as a list, files as `File`s. Disabled fields are left out.
- `check()` checks all, or a name, a list, or the fields in an element (a step); it resolves to `true` or `false`. `error(name, text)` puts a text on a field (`''`: the line above the buttons), `fail(err)` shows a thrown error as `onSubmit`'s are, `errors`, `clear()`, `destroy()`.
- The words: `data-problem="…"` on a field, or `Dash.form.text` for all of them. Where they go: the field's `.err`, else a `.field-err` under the box, or an element with `data-error-for="name"`. `formnovalidate` on a button skips the checks.
- Fields that are drawn again keep their marks, and a form that is drawn again as a whole is followed by its `id`.

**`Dash.unsaved`.** Changes a reader would lose: leaving the page, or closing a dialog, asks first.

```js
Dash.form('settings', { unsaved: true, onSubmit: (values) => Dash.api('/api/settings', { method: 'PUT', json: values }) });
const m = Dash.modal({ title: 'Rename', body, unsaved: true, actions: [{ label: 'Save', value: 'save', primary: true }], onAction: save });
if (await Dash.unsaved.leave()) showAnother(); // a view the page changes by itself
```

- A form is changed once the reader has changed a field with a `name` (the kit's fields too); putting it back makes it clean. It gets `data-dirty`, and an `.unsaved-note` in it shows. What the page puts in a field is where it starts, so a form filled or drawn again by the page isn't changed by that.
- While a form is changed, leaving the page asks (the browser's own question), except by its own submit. A dialog with a changed form asks "Discard your changes?" before ×, Cancel, Escape, a click outside or a phone's back button close it; its actions and the page's `close()` don't ask.
- Clean again: `.saved()` (a page that saves by its own `fetch` calls it), a successful `onSubmit` (with `Dash.form`'s `unsaved: true`), a reset, or Discard. `<form data-unsaved>` needs no code. `Dash.unsaved.leave(within)` is `true` at once, or asks. `Dash.unsaved.text` has the words.
- Handle: `el`, `dirty`, `changed` (names), `saved()`, `destroy()`. `onChange(dirty, handle)` when it flips. `m.unsaved` and `form.unsaved` are the handles `Dash.modal` and `Dash.form` made.

**`Dash.modal`.** For more than a question: a form that saves, details that keep updating, a long list.

```js
const m = Dash.modal({
  title: 'Edit web-1', size: 'lg', cancel: 'Cancel',
  body: '<label class="field"><span>Name</span><input class="input" name="name" required></label>',
  actions: [{ label: 'Delete', value: 'delete', tone: 'bad' }, { label: 'Save', value: 'save', primary: true }],
  onAction: async (value, m) => {
    if (value === 'save') await Dash.api('/api/servers/1', { method: 'PUT', json: m.fields() }); // an error shows in the foot and keeps it open
    if (value === 'delete' && !(await Dash.confirm('Delete web-1?', { tone: 'bad', ok: 'Delete' }))) return false; // false keeps it open
  },
});
const { value, fields } = await m.closed; // value: the action's, or null after ×, Cancel, Escape or a click outside
```

- The action button is busy (disabled, with a spinner) while `onAction` runs.
- Enter in a field presses the `primary` action, after the fields' own checks (`required`, `type="email"`). Give your own buttons in the body `type="button"`.
- `rules`: `Dash.form` does the checking, so what is wrong shows under each field (`{}`: just the fields' own checks), and an error from `onAction` with `errors: { name: 'text' }` lands on the fields. `m.form` is its handle.
- `m.update({ title, text, body, actions })` changes it while it is open; the body is redrawn like `Dash.render`, so what the reader is typing stays. `m.body` is the part that scrolls, `m.error(text)` shows a line in the foot, `m.close(value)` ends it.
- `dismissable: false`: no ×, and Escape and clicks outside do nothing, for something that must finish. `drawer: true` slides it in from the right.

**`Dash.popup` and `Dash.menu`.** A popup floats above everything, a sideways-scrolling table or an open dialog included. It closes on a click outside, on Escape (the focus goes back to its button) or with `.close()`, and it follows its button when the page scrolls or a refresh redraws it (the new copy with the same id, `data-key`, or tag and `data-` attributes; with none, it closes).

```js
Dash.popup(button, '<p class="popup-title">web-1</p><p class="popup-text">Checked 2 min ago</p>', { align: 'end' });

const choice = await Dash.menu(button, [
  { heading: 'Server' },
  { label: 'Rename', value: 'rename', hint: 'F2' },
  { label: 'Wrap lines', checked: true },
  '-',
  { label: 'Delete', value: 'delete', tone: 'bad', disabled: !canDelete },
]);

row.addEventListener('contextmenu', async (e) => { e.preventDefault(); const v = await Dash.menu(e, items); }); // at the pointer
```

- `content`: HTML, an element, or a function `(popup) => …`. `placement`: `bottom` (default), `top`, `right` or `left`; it flips when there's no room, and stays inside the window. `align`: `start`, `center` or `end`. `focus: true` puts the focus inside.
- The handle: `.el`, `.close(value)`, `.update(content)`, `.closed` (a promise of the close value).
- A menu moves with the arrow keys, Home, End and first letters; Enter picks, Tab and Escape leave. An item is a string or `{ label, value, hint, tone, disabled, checked, href }`; `'-'` is a line and `{ heading }` a small label.
- It uses the browser's own popovers where there are some, and works the same without them.

Options: `sort: { key, dir, store }`; `perPage` (0 = no pager) and `sizes`; `noun` for the pager's "of 23 servers"; `key` (a field or a function) so a refresh keeps the focused row; `rowClass: (row) => 'marked bad'`; `empty` text; `cls` (table classes, `'stack'` by default); `wrap: true` for a table that is its own card; `onRow(row, event)` for a click or Enter on a row (not on a button or link inside it); `filter` to start filtered. It draws with `Dash.render`.

## Where it came from

| piece | from |
|---|---|
| tokens, `--c` tints, pills, dots, tags, callouts, sidebar and rail, donut, gauges, column chart, hbars, notices | agent-dash (`dashboard.html`) |
| `data-theme` light/dark, banner, stats, cards, timeline lanes, table header strip, blurred IPs, sign-in with an error box | fleet dashboard |
| hero, split bar, 24 h change pills, toolbar and search, switch, dialog editor, toast, flash, stacked phone rows | balances dashboard |
| pager and page numbers, chips, solid segmented control, ETag fetch, sparkline | payout dashboard |
| sticky table header under the top bar, medals, blocked tag, sub-rows, drawer, skeletons, copy feedback | leaderboard dashboard |

Where the dashboards disagreed, this kit follows agent-dash and the balances dashboard, which the user praised:

- the soft segmented control is the default (`.seg.solid` keeps the other look);
- `.dot` is 8 px (9 px in `.live`);
- `.toast` is the message at the bottom and `.notice` is the alert in the corner;
- active states use ARIA attributes (`aria-pressed`, `aria-current`, `aria-sort`) instead of `.on`/`.active` classes.

## Moving a dashboard onto it

1. Back up the page, then link `dash.css` and `dash.js` (or paste them in).
2. Rename the colour variables with the table above, and delete the page's own `:root` blocks.
3. Swap components one area at a time, checking with screenshots at 390, 860, 1200 and 1440 px in light and dark. Compare the old and the new page side by side with the same data: visible text, colours and column counts should match.
   - `.seg button.on` / `.active` become `aria-pressed="true"`;
   - `.leaderboard`, `.scroller` tables become `.table`;
   - the page's own `esc`/`fmt*`/`ago`/`copy` helpers become `Dash.*`;
   - hand-written "keep focus / keep open details / don't refresh while selecting" code becomes `Dash.render`, and the try/catch around each fetch that sets the status becomes `Dash.poll(…, { live })`;
   - a status that names a colour goes through a lookup table (`{ waiting: 'orange', … }[s] || 'idle'`), never straight into `class`: some status words are also kit classes (`.shell` is the sidebar layout).
4. Keep the page's own `<style>` for what is really its own, such as a one-off grid of columns.

## The docs

`docs/` is written by `node tools/docs.mjs` from the pages in `docs-src/`: edit those, then run it (the tests fail while `docs/` is out of date). In a source page:

- `<section id="select" data-terms=".select Dash.slider">` with an `<h2>`: a section of the page, a chip in its list of contents, and the names the search finds there. Every class in `dash.css` and every `Dash` function has to be named in some section (a test counts them).
- `<example>…</example>`: HTML, and scripts, shown live where it stands and printed under it from the same text, with Copy, Phone (a 390 px preview) and the other theme. `<example frame>` is for something that takes the whole screen, like a bottom nav: it is only printed, and the previews show it alone.
- `data-nav="…"` on a section is its name in the sidebar, where its title is too long for one.
- `<components></components>`: a card for every section of the pages under Components, by class. The sidebar and that page come from the list of pages at the top of `tools/docs.mjs` (file, title, class) and the pages' sections; nothing else has to be kept up.
- `<utilities group="flex"></utilities>`: that group's classes from `tools/utils.mjs`, with what each sets and which prefixes it takes.

The pages link the kit as `../dash.css`, so GitHub Pages serving this repository from its root shows them at `/docs/`. `node tools/docs.mjs --flat DIR` writes the same pages with the kit beside them, for hosting the docs on their own.

## Tests

```sh
node --test test/dash.test.mjs
```

The tests cover the formatters, sorting, paging, escaping in every builder, and chart sizes. For `dash-utils.css`, they check four things: it is what `tools/utils.mjs` writes; no utility takes the name of a kit class; shorthands come before their parts and the variants come in order; and it stays within its size budget. They also check that the two dark palettes in `dash.css` are equal, that every token has a dark value, and that every class used in the pages and in dash.js exists in `dash.css`. For the small kit, they check that `small/` and the ESP32 page's `index.html.gz` and `page.h` are what `tools/small.mjs` writes, that it has every function it promises and its builders give what the whole kit's do, that every class it and the ESP32 page use is in `small/dash.css`, and that `esp32.ino` answers every field the page reads. For the docs, they check that `docs/` is what `tools/docs.mjs` writes, that every kit class and `Dash` function is named on some page, that every class the docs use exists, and that the links between the pages lead somewhere. For layout, `test/screens.mjs` loads every page (the docs too) in headless Chromium at 390, 700, 860 and 1440 px, light and dark. It fails on a page wider than the window, a console error, a stacked table whose rows aren't cards at the right widths (or whose `td.actions` left the card's corner), or text below 4.5:1 on what is really behind it (3:1 for large text; what is disabled doesn't count). It needs Playwright, which the kit itself doesn't:

`test/behaviour.mjs` checks in the same browser what a node test can't see: `Dash.render` keeping focus, typing, open details, scroll and a selection; the poll's live status; the chart readout; copy buttons across a redraw; the sidebar event; the search count; saved choices in `Dash.seg`; `.topbar.static-md` and phone tiles; `Dash.table`, tabs, menus, tooltips, dialogs, `Dash.search`, `Dash.key`, live times and stacked columns; and modals, popups and menus (each popup check runs with the browser's own popovers and without them), and what shows above an open dialog; lanes; and, on a page served with `style-src 'self'` (`test/csp.html`), `Dash.lanes` and the sizing builders with `Dash.config.csp`, drawn as without the policy and with no violations; and `dash-utils.css` next to the kit (`test/utils.html`): every rule parses, utilities beat the kit's rules while its modifiers keep their meaning, and the widths, `dark:` both ways, hover, focus and print work; the components on `test/components.html` (slider values, file drops, the offcanvas drawer, the stepper on a phone, the combobox with the keyboard, the mouse, a server search and inside a dialog, and the date picker's keyboard grid, range and typed dates); the docs' search and their phone and theme previews; what shows in high contrast, by its pixels (`test/contrast.html`); values the reader hides, in the page, in its text boxes and across tabs (`test/private.html`); and line charts: where things are, the crosshair by mouse, finger and key, gaps, time labels through a clock change, and under a strict style policy (`test/lines.html`); and table rows to pick and to open: by mouse, range, key and from the page, through a refresh, what is in a row's details staying as it was, details that take a moment or fail, hidden values, and cards on a phone (`test/rows.html`); trees and lists: keys, picking, dragging by mouse and finger, saving a new order, loading, filters (`test/lists.html`, and `test/csp-lists.html` under a strict style policy); the richer fields: what each sends, by mouse, keys and finger (`test/fields.html`, `test/csp-fields.html`); the dashboard tools: the palette, logs that keep their place, JSON, panes, heatmaps and days (`test/tools.html`, `test/csp-tools.html`); boards: cards dragged by mouse and finger, moved by key and menu, saves that fail or cross a refresh (`test/board.html`); unsaved changes: the browser's question before the page is left, and the one before a dialog closes, by Escape, ×, a click outside and a back button (`test/unsaved.html`); the docs' sidebar, its Ctrl+K and the list of components; and the small kit: the ESP32 page from a stand-in for the board (`test/esp32-board.mjs`: the gzipped page and `/status`, a board that goes away and comes back, made-up numbers off a board), the same page with the whole kit in its place pixel for pixel in light, dark, at 390 px and in forced colours, and the page wiring it keeps doing what the whole kit's does (`test/small.html`). `KIT=<dir>` serves `dash.css`, `dash.js` and `dash-utils.css` from another folder, to try a change (the node tests read it too, and `tools/utils.mjs` from there when it has one).

```sh
npm i --no-save playwright-core && npx playwright-core install --only-shell chromium
npm run screens            # SHOTS=1 npm run screens also saves the screenshots to screens/
npm run behaviour
node test/only.mjs 1.17    # only the parts of it with that in their name
```

## Licence

[MIT](LICENSE). Use it, change it, sell what you make with it; keep the licence line at the top of the files you copy. To change the kit itself, see [CONTRIBUTING.md](CONTRIBUTING.md).

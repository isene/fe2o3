# Fe₂O₃ — Rust Terminal Suite

<img src="docs/img/fe2o3.svg" align="left" width="150" height="150">

![Rust](https://img.shields.io/badge/language-Rust-f74c00) ![License](https://img.shields.io/badge/license-Unlicense-green) ![Platform](https://img.shields.io/badge/platform-Linux%20%7C%20macOS-blue) ![Stay Amazing](https://img.shields.io/badge/Stay-Amazing-important)

A suite of fast, opinionated terminal tools written in Rust. Single static binaries. Shared TUI foundation (crust). No runtime dependencies.

**Landing page:** [isene.org/fe2o3](https://isene.org/fe2o3/)

<br clear="left"/>

## The launcher

This repo also holds `fe2o3` itself: the suite as a grid of cards, one per
app, with its logo, its name and what it is. Type a few letters
and only the cards that match stay; Backspace takes a letter back and Esc
empties the search. Arrow keys move, Enter runs it **in the same
terminal**, F1 shows that app's own help, F4 opens its repo.

It is also the installer. What you have has a solid frame and a green
`✓`; what you do not have is dashed with an amber `↓`. F2 fetches the one
under the cursor, F3 fetches every missing one in view — so you can take
the launcher alone and pick up only the apps you fancy. Binaries land in
`~/bin` if you have it, else `~/.local/bin`. A `~/bin/<tool>` that is a
symlink to a local build is left alone.

![the fe2o3 launcher](docs/img/fe2o3-launcher.png)

```bash
cargo build --release        # or grab the binary from Releases
fe2o3                        # the grid
fe2o3 -l                     # the suite as plain text
fe2o3 --install squad        # one command from its latest release
```

Adding an app to the suite is one command:

```bash
tools/add-app isotopes --kind "Chart of the Nuclides" --group Science \
  --blurb "3,386 isotopes, how they decay and what into" \
  --desc "Neutrons across, protons up, coloured by how each one comes apart."
```

That writes the launcher row, renders the card logo from the app's own
SVG, adds the table rows here and in `CLAUDE.md`, puts a card on the
landing page in the right group with the count bumped, and drops a
release workflow into the app's repo if it has none. `--check` shows
what it would do; running it twice changes nothing the second time.

One change across every app repo is one command too:

```bash
tools/each -- git status --short                        # run in each repo
tools/each --uses crust -- cargo update -p fe2o3-crust  # only crust users
tools/each --commit "Cargo.lock: crust 0.1.84" --push   # commit what changed
```

It runs the command in each repo listed in `src/apps.rs` and prints one
line per repo. The failures are listed at the end. A repo with
uncommitted changes is skipped, so each commit has only the command's
changes.

`--commit` alone commits what the last run changed; add `-- CMD` to run
and commit in one go. `--tag patch` bumps the patch version, adds
`(vX.Y.Z)` to the subject and tags it. `--push` pushes the commit and
the tag.

## The tools

### Binaries

| Tool | Release | Role | Ruby equivalent |
|---|---|---|---|
| [pointer](https://github.com/isene/pointer) | ![pointer](https://badgen.net/github/release/isene/pointer) | File manager | [RTFM](https://github.com/isene/RTFM) |
| [scribe](https://github.com/isene/scribe) | ![scribe](https://badgen.net/github/release/isene/scribe) | Modal text editor for writers | — |
| [gluon](https://github.com/isene/gluon) | ![gluon](https://badgen.net/github/release/isene/gluon) | Mail, calendar, tasks and Claude in one app (a Home tab with unread mail, the agenda and tasks over a Claude pane; kastrup, tock and ~/.tasks/todo.hl as tabs) | — |
| [gaze](https://github.com/isene/gaze) | ![gaze](https://badgen.net/github/release/isene/gaze) | Web browser around WebKitGTK (qutebrowser keys, Firefox-style tab groups, saved logins in one encrypted file, dark pages) | — |
| [kastrup](https://github.com/isene/kastrup) | ![kastrup](https://badgen.net/github/release/isene/kastrup) | Messaging hub (email, RSS, chat) | [Heathrow](https://github.com/isene/heathrow) |
| [tock](https://github.com/isene/tock) | ![tock](https://badgen.net/github/release/isene/tock) | Calendar with ephemeris | [Timely](https://github.com/isene/timely) |
| [folio](https://github.com/isene/folio) | ![folio](https://badgen.net/github/release/isene/folio) | Terminal PDF reader (text / page / split modes, source-aware editing, corpus search) | — |
| [scroll](https://github.com/isene/scroll) | ![scroll](https://badgen.net/github/release/isene/scroll) | Web browser | [brrowser](https://github.com/isene/brrowser) |
| [hush](https://github.com/isene/hush) | ![hush](https://badgen.net/github/release/isene/hush) | A call that sends nothing while you are quiet (Opus for the voice, H.264 on the graphics chip for the picture, both gated) | — |
| [fleet](https://github.com/isene/fleet) | ![fleet](https://badgen.net/github/release/isene/fleet) | Claude Code mission control (session states, workspace jump, inbox watch, message bus) | — |
| [deck](https://github.com/isene/deck) | ![deck](https://badgen.net/github/release/isene/deck) | A paned front for Claude Code (answers, a tool log and a status line; resumes a session by its bookmark tag; the Claude pane in gluon) | — |
| [CC-sessions](https://github.com/isene/CC-sessions) | ![CC-sessions](https://badgen.net/github/release/isene/CC-sessions) | Claude Code session manager (`cc`/`cl`: bookmark + resume sessions with tags, `/bm` command) | CC-sessions ≤1.5 (Ruby) |
| [computer](https://github.com/isene/computer) | ![computer](https://badgen.net/github/release/isene/computer) | Voice control (hold a key, speak, and Claude switches workspaces, starts apps or answers) | — |
| [rpnx](https://github.com/isene/rpnx) | ![rpnx](https://badgen.net/github/release/isene/rpnx) | RPN / XRPN scientific calculator (HP-41 stack, cycling shift pages, runs XRPN programs) | [T-REX](https://github.com/isene/T-REX) |
| [viewer](https://github.com/isene/viewer) | ![viewer](https://badgen.net/github/release/isene/viewer) | Universal file viewer (tables, docs, slides, pdf, images, code; launches the right editor) | — |
| [beam](https://github.com/isene/beam) | ![beam](https://badgen.net/github/release/isene/beam) | Remote control for the presentation workspace (shows any window on WS10) | — |
| [grid](https://github.com/isene/grid) | ![grid](https://badgen.net/github/release/isene/grid) | AI-native spreadsheet (csv/xlsx/ods, formula engine, Claude editing) | — |
| [galaxy](https://github.com/isene/galaxy) | ![galaxy](https://badgen.net/github/release/isene/galaxy) | Your repos as a spiral galaxy (a star per repo, sized by its code, coloured by its language, flaring on a commit; Enter opens it in pointer) | — |
| [hl2web](https://github.com/isene/hl2web) | ![hl2web](https://badgen.net/github/release/isene/hl2web) | HyperList to interactive HTML (folding, search, references) | — |
| [hypergraph](https://github.com/isene/hypergraph) | ![hypergraph](https://badgen.net/github/release/isene/hypergraph) | HyperList to graph (Graphviz; states or transitions, themes, PNG/SVG/PDF/HTML) | — |
| [astro](https://github.com/isene/astro) | ![astro](https://badgen.net/github/release/isene/astro) | Astronomy panel + telescope/eyepiece catalog | [astropanel](https://github.com/isene/astropanel) + [telescope-term](https://github.com/isene/telescope) |
| [moon](https://github.com/isene/moon) | ![moon](https://badgen.net/github/release/isene/moon) | The Moon as it looks tonight (near side from NASA's LRO map, lit for the phase, a strip of the days around it, and a zoomable map with the features named; all in real pixels through glow where the terminal shows images, braille and half-blocks elsewhere) | — |
| [stars](https://github.com/isene/stars) | ![stars](https://badgen.net/github/release/isene/stars) | Hertzsprung-Russell diagram explorer (461 named stars in their black-body colours, evolutionary tracks, full Wikipedia article per star, and a sky map to pick from; real pixels where the terminal shows images) | — |
| [exoplanets](https://github.com/isene/exoplanets) | ![exoplanets](https://badgen.net/github/release/isene/exoplanets) | The known exoplanets (6,309 worlds by orbit and size, systems, habitable zones) | — |
| [universe](https://github.com/isene/universe) | ![universe](https://badgen.net/github/release/isene/universe) | Every scale of the universe (37 rungs from the quantum foam to the cosmic web, each drawn in real pixels, with a ruler from 10⁻³⁵ to 10²⁷ metres) | — |
| [particles](https://github.com/isene/particles) | ![particles](https://badgen.net/github/release/isene/particles) | Standard Model explorer (17 fundamental particles + proton/neutron, and a rotatable zoom from atom to quark) | — |
| [isotopes](https://github.com/isene/isotopes) | ![isotopes](https://badgen.net/github/release/isene/isotopes) | Chart of the nuclides (3,386 isotopes, decay modes, half-lives, decay chains) | — |
| [elements](https://github.com/isene/elements) | ![elements](https://badgen.net/github/release/isene/elements) | Periodic table explorer (118 elements + hypothesized 119–126, full Wikipedia article per element, offline) | — |
| [alchemy](https://github.com/isene/alchemy) | ![alchemy](https://badgen.net/github/release/isene/alchemy) | Chemistry bench (pour reagents together and watch the colour, the precipitate, the gas and the salt left behind; flame tests and the iodine clock; the bench in real pixels where the terminal shows images) | — |
| [circuit](https://github.com/isene/circuit) | ![circuit](https://badgen.net/github/release/isene/circuit) | Electronics bench (wire up batteries, resistors, capacitors, LEDs, switches, transistors and logic chips, watch every voltage live, with challenges from an LED to a stopwatch) | — |
| [fractal](https://github.com/isene/fractal) | ![fractal](https://badgen.net/github/release/isene/fractal) | Chaos and fractals in real pixels, braille where the terminal has none (Mandelbrot, Julia, logistic map, Lorenz, Hénon) | — |
| [gazette](https://github.com/isene/gazette) | ![gazette](https://badgen.net/github/release/isene/gazette) | Daily news digest reader | — |
| [watchit](https://github.com/isene/watchit) | ![watchit](https://badgen.net/github/release/isene/watchit) | Movie / series browser | [IMDB-terminal](https://github.com/isene/IMDB) |
| [tune](https://github.com/isene/tune) | ![tune](https://badgen.net/github/release/isene/tune) | Spotify Connect controller (search, library, queue, devices, transport), plus local music files and internet radio through mpv | — |
| [melody](https://github.com/isene/melody) | ![melody](https://badgen.net/github/release/isene/melody) | Melody maker — piano-roll play / record / edit, metronome, WAV export | — |
| [library](https://github.com/isene/library) | ![library](https://badgen.net/github/release/isene/library) | Generative personal library (curate a shelf of books that should exist, then have them written and read aloud on demand) | — |
| [amar](https://github.com/isene/amar) | ![amar](https://badgen.net/github/release/isene/amar) | Amar RPG companion (NPC / encounter / town / weather forge, campaign tracker, lore, AI inspire) | [Amar-Tools](https://github.com/isene/Amar-Tools) |
| [funkeys](https://github.com/isene/funkey) | ![funkey](https://badgen.net/github/release/isene/funkey) | Game picker: the games on funkey as cards with screenshots, Enter plays one; ships from the funkey repo with `climb`, `jumpman`, `invaders`, `drive`, `soar`, `castle` and `doom` | — |
| [gambit](https://github.com/isene/gambit) | ![gambit](https://badgen.net/github/release/isene/gambit) | Chess against a language model (claude -p by default, or any API key; the rules in full, proven by perft counts) | — |
| [typo](https://github.com/isene/typo) | ![typo](https://badgen.net/github/release/isene/typo) | Touch-typing tutor (strict drills, live WPM/accuracy, US + Norwegian layouts) | — |
| [petri](https://github.com/isene/petri) | ![petri](https://badgen.net/github/release/isene/petri) | Petri net player — load a net, fire transitions, watch conflicts, find deadlocks | — |
| [launch](https://github.com/isene/launch) | ![launch](https://badgen.net/github/release/isene/launch) | App launcher: your helpers from ~/.launch above, every program below, one search for both; replaces rofi | — |
| [herald](https://github.com/isene/herald) | ![herald](https://badgen.net/github/release/isene/herald) | Desktop notifications over D-Bus: boxes at the top right, coloured by urgency, closed by timeout, click or Ctrl+Space; replaces dunst | — |
| [yank](https://github.com/isene/yank) | ![yank](https://badgen.net/github/release/isene/yank) | Clipboard history that pastes back into the previous window (replaces copyq) | — |
| [roam](https://github.com/isene/roam) | ![roam](https://badgen.net/github/release/isene/roam) | Wi-Fi and VPN in the terminal (join, leave, forget, rescan, radio, VPNs), straight to NetworkManager over D-Bus; replaces nm-applet | — |
| [fx](https://github.com/isene/fx) | ![fx](https://badgen.net/github/release/isene/fx) | Views and effects of the desktop with tick boxes (LCARS, the transporter beam-in); one key instead of one per effect | — |
| [drain](https://github.com/isene/drain) | ![drain](https://badgen.net/github/release/isene/drain) | Battery-drain triage TUI (top wakers, per-WS attribution) | — |
| [prism](https://github.com/isene/prism) | ![prism](https://badgen.net/github/release/isene/prism) | TUI color picker (FG/BG slots, RGB+HSV, WCAG contrast) | — |
| [fonts](https://github.com/isene/fonts) | ![fonts](https://badgen.net/github/release/isene/fonts) | TUI font picker with live previews (enumerates installed fonts via glyph); returns family + size | — |
| [torii](https://github.com/isene/torii) | ![torii](https://badgen.net/github/release/isene/torii) | Captive-portal listener (NetworkManager → Firefox) | — |
| [lookout](https://github.com/isene/lookout) | ![lookout](https://badgen.net/github/release/isene/lookout) | Server checks as statuses and graphs (green, amber or red per server, a graph per check, from fleet's checkup log over ssh) | — |
| [vault](https://github.com/isene/vault) | ![vault](https://badgen.net/github/release/isene/vault) | Passwords in one encrypted file (find by typing, Enter copies for one paste and the clipboard empties itself, tags as tabs; the same file the gaze browser and its phone half fill logins from) | — |
| [coaching](https://github.com/isene/coaching) | ![coaching](https://badgen.net/github/release/isene/coaching) | The people you coach (a card with picture and CV, goals, a roadmap, a timeline of notes and the tock calendar for each; the page takes the person's colour) | — |
| [dm41](https://github.com/isene/dm41) | ![dm41](https://badgen.net/github/release/isene/dm41) | Shows a DM41X calculator's programs, registers, flags and X-Memory files, and saves edited programs as .raw files | — |
| [indi](https://github.com/isene/indi) | ![indi](https://badgen.net/github/release/isene/indi) | Telescope gear through an INDI server (focuser, mount with go-to by name, camera pictures with stars and HFR, live stacking, tonight's plan from Claude, every driver setting) | — |
| [neon](https://github.com/isene/neon) | ![neon](https://badgen.net/github/release/isene/neon) | A folder as a neon city at night in 3D (files as towers, folders as gates with a tunnel behind them), or as a star system a starship flies through (t); Ctrl+W in pointer, built on funkey | — |
| [earth](https://github.com/isene/earth) | ![earth](https://badgen.net/github/release/isene/earth) | The Earth through 4.5 billion years (drifting continents on 109 old maps, impacts, extinctions, the spread of people, the states of history from 3400 BC, and this week's earthquakes from the USGS; real pixels where the terminal shows images) | — |
| [findings](https://github.com/isene/findings) | ![findings](https://badgen.net/github/release/isene/findings) | Looks for what nobody reported in public raw data (Kepler brightness curves first; faults, known findings and chance are thrown out, and the share of known planets found again is the trust) | — |
| [ferry](https://github.com/isene/ferry) | ![ferry](https://badgen.net/github/release/isene/ferry) | Folder sync through one relay you run (sealed on each device, every delete kept for 30 days, one command to add a folder); replaces Syncthing | — |

### Retired

Superseded by the assembly tools in [CHasm](https://github.com/isene/chasm), which do the same job with a fraction of the cycles.

| Tool | Release | Was | Replaced by |
|---|---|---|---|
| [rush](https://github.com/isene/rush) | ![rush](https://badgen.net/github/release/isene/rush) | Interactive shell | [bare](https://github.com/isene/bare) |
| [crush](https://github.com/isene/crush) | ![crush](https://badgen.net/github/release/isene/crush) | Configuration TUI for rush | [bareconf](https://github.com/isene/bareconf) |

> [nova](https://github.com/isene/nova) and [scope](https://github.com/isene/scope) have been merged into **astro** and are archived. [hyper](https://github.com/isene/hyper) has been folded into **scribe** — `.hl` editing now lives there with full hyperlist.vim parity. All three READMEs link to their replacements.

### Libraries

| Crate | Release | Role | Ruby equivalent |
|---|---|---|---|
| [crust](https://github.com/isene/crust) | ![crust](https://badgen.net/github/release/isene/crust) | TUI foundation (panes, colors, input) | [rcurses](https://github.com/isene/rcurses) |
| [glow](https://github.com/isene/glow) | ![glow](https://badgen.net/github/release/isene/glow) | Inline images (kitty / sixel / w3m / braille) | [termpix](https://github.com/isene/termpix) |
| [highlight](https://github.com/isene/highlight) | ![highlight](https://badgen.net/github/release/isene/highlight) | Theme-aware syntax highlighter (~18 source langs + HL / Markdown / LaTeX / email) | — |
| [orbit](https://github.com/isene/orbit) | ![orbit](https://badgen.net/github/release/isene/orbit) | Moon phases, ephemeris, sun / planet positions | [ephemeris](https://github.com/isene/ephemeris) |
| [starmap](https://github.com/isene/starmap) | ![starmap](https://badgen.net/github/release/isene/starmap) | The naked-eye sky, real pixels through glow or braille, star colours from each star's temperature (9,096 stars with distances, constellation figures, star picker) | — |
| [plot](https://github.com/isene/plot) | ![plot](https://badgen.net/github/release/isene/plot) | Terminal charts (sparkline / line / candle / bar) with Unicode + ANSI | [termchart](https://github.com/isene/termchart) |
| [fe2o3-rpnx-core](https://github.com/isene/rpnx-core) | ![rpnx-core](https://badgen.net/github/release/isene/rpnx-core) | RPN / XRPN calculator engine shared by rpnx (TUI) + the RPNx phone app | — |
| [mail](https://github.com/isene/mail) | ![mail](https://badgen.net/github/release/isene/mail) | Email plumbing (MIME, HTML-to-text, read state across devices) shared by kastrup + the nomad mail app | — |
| [feed](https://github.com/isene/feed) | ![feed](https://badgen.net/github/release/isene/feed) | RSS / Atom parsing shared by kastrup + the nomad kastrup app | — |
| [ferrite](https://github.com/isene/ferrite) | ![ferrite](https://badgen.net/github/release/isene/ferrite) | Embedded SQL database that keeps its tables in memory: five times SQLite on reads, ahead on writes, a log and a snapshot on disk ([the comparison](https://isene.org/ferrite/)) | — |
| [still](https://github.com/isene/still) | ![still](https://badgen.net/github/tag/isene/still) | Test what a terminal program costs while it waits: CPU time, wake-ups, and whether it ends when its terminal is gone. A library for tests and a command for any program |
| [funkey](https://github.com/isene/funkey) | ![funkey](https://badgen.net/github/release/isene/funkey) | Game engine for the terminal: a pixel frame shown two pixels a cell or as real pixels, held keys, a fixed-step loop that pauses at no cost, sprites, tiles, platformer physics, sound, a 3D rasterizer, a textured multi-core scene and a Doom renderer; `climb`, `jumpman`, `invaders`, `drive`, `soar`, `castle` and the full `doom` run on it; `funkeys` picks one | — |

## Companion apps — [nomad](https://github.com/isene/nomad)

The mobile half of the family. **[nomad](https://github.com/isene/nomad)** is a
single Android monorepo — a shared **Rust core** (the same logic as the
desktop, via [UniFFI](https://mozilla.github.io/uniffi-rs/)) under thin
**Kotlin / Compose** shells. Each app carries one Fe₂O₃ workflow off the laptop
and syncs its data over [ferry](https://github.com/isene/ferry) — no Google account,
no cloud middleman.

| App | Pairs with | Role |
|---|---|---|
| **tasks** | [scribe](https://github.com/isene/scribe), [kastrup](https://github.com/isene/kastrup) | HyperList todo editor + Glance widget for `~/.tasks/todo.hl` |
| **hyperlist** | [scribe](https://github.com/isene/scribe) | General HyperList editor with full syntax highlighting |
| **relay** | [kastrup](https://github.com/isene/kastrup) | Notification gateway (WhatsApp / Messenger / IG / SMS / Discord → kastrup) — replaces the laptop Marionette bridge |
| **astro** | [astro](https://github.com/isene/astro) | Ephemeris, weather + observing conditions, events, APOD, gear catalog |
| **orrery** | [astro](https://github.com/isene/astro) | Astronomy clock: a 24-hour dial with twilights, rise and set, hourly weather, planet paths and the Moon's phase |
| **watchit** | [watchit](https://github.com/isene/watchit) | TMDB movie / series browser with wish/dump lists |
| **amardice** | [amar](https://github.com/isene/amar) | Amar RPG O6 dice roller (skill / combat / fear) |
| **rpnx** | [rpnx](https://github.com/isene/rpnx) | Pocket HP-41 RPN calculator + FOCAL program runner (same engine as the rpnx TUI) |
| **scribe** | [scribe](https://github.com/isene/scribe) | Distraction-free notes pad — touch companion to the scribe editor |
| **ref** | — | Offline, searchable reference reader (glossaries, books, personal writings) |
| **vox** | — | Voice quick-capture — pocket version of the laptop `Win+a` voice-to-text |
| **gazette** | [gazette](https://github.com/isene/gazette) | Daily news digest reader — browse the last 7 issues (and PDF) synced into `~/.news` |
| **books** | [library](https://github.com/isene/library) | The library on your phone, read-only: only the books you have made, grouped by shelf, with inline figures and spoken tracks |
| **onepage** | — | Minimal Android home launcher (one screen, freely-placed widgets, your apps in a panel on a swipe up, switched off while a bank app runs, folders three to six icons wide, widgets in a second column on its side, uninstall an app from the panel or the app list, zero idle cost) |
| **kastrup** | [kastrup](https://github.com/isene/kastrup) | Your Gmail inboxes and RSS feeds on the phone — same decoder as kastrup, bodies on demand, an explicit Mark READ that reaches the laptop |
| **gaze** | [gaze](https://github.com/isene/gaze) | Web browser around Android's WebView: tabs sent to and from the laptop, the laptop's encrypted passwords and bookmarks, ad blocking, dark pages |
| **fresh** | — | Every installed app, newest first: tap opens one, long-press for app info or uninstall |
| **pointer** | [pointer](https://github.com/isene/pointer) | File manager: tag items, walk to another folder, copy or move them there; a trash, undo for every step, tabs, archives that open as folders, search inside files, and marked folders that other apps can save into |
| **tock** | [tock](https://github.com/isene/tock) | Calendar: the calendars the phone already syncs as a month and an agenda, with reminders, a home-screen agenda widget, and each calendar in the colour tock has for it on the laptop |
| **prism** | [prism](https://github.com/isene/prism) | Colour picker: a foreground and a background, R/G/B and H/S/V sliders, hex, sample text and the WCAG contrast of the pair, copy in four formats |
| **fleet** | [fleet](https://github.com/isene/fleet) | Claude Code sessions: a buzz when one finishes, its last answer and open questions, answers by tap, messages back, and drop for an item answered on the laptop |

## Install everything

Get the launcher, then let it fetch the rest: press `I` in the grid and
every app you do not have is downloaded.

```bash
mkdir -p ~/bin    # and have ~/bin on your PATH
curl -L "https://github.com/isene/fe2o3/releases/latest/download/fe2o3-linux-x86_64" \
  -o ~/bin/fe2o3 && chmod +x ~/bin/fe2o3
fe2o3          # then press I

# Other platforms: replace -linux-x86_64 with:
#   -linux-aarch64   (Raspberry Pi, ARM64 Linux)
#   -macos-x86_64    (Intel Mac)
#   -macos-aarch64   (Apple Silicon)
```

Or grab them all straight from the shell:

```bash
for app in pointer kastrup scribe folio scroll gazette tock astro watchit torii prism fonts drain amar tune melody petri library grid viewer rpnx typo fleet hl2web beam yank moon stars exoplanets gambit alchemy gaze hush roam launch herald deck fx galaxy computer lookout vault coaching dm41 indi neon earth findings ferry elements isotopes particles circuit fractal universe; do
  curl -L "https://github.com/isene/$app/releases/latest/download/$app-linux-x86_64" \
    -o ~/bin/$app && chmod +x ~/bin/$app
done
```

The Linux binaries are static: they run on any distribution, old or new.
Four are not. scroll, tune, hush and gaze need glibc 2.39 or newer (Ubuntu
24.04, Debian 13, Arch), and so do kastrup and tock on ARM. Three of the
four also need a system library to start:

```bash
# gaze (WebKitGTK 6.0, GTK 4), hush (Opus), tune (PulseAudio)
sudo apt install libwebkitgtk-6.0-4 libgtk-4-1 libopus0 libpulse0   # Debian, Ubuntu
sudo pacman -S webkitgtk-6.0 gtk4 opus libpulse                     # Arch
```

This install is tried on clean Ubuntu, Debian and Arch machines every
week by `test/install-check.sh`. Debian 12 is among them, for the static
binaries.

`hypergraph` is the one Ruby member: clone it and symlink the script,
since it ships a `lib/` next to the executable rather than one binary.

`funkeys` and the six games come from one repo; the loop for them is on
[funkey's release page](https://github.com/isene/funkey/releases/latest).

## Views

A view gives one look to the status bar and window borders
([tile](https://github.com/isene/tile)), the notices
([herald](https://github.com/isene/herald)), the launcher
([launch](https://github.com/isene/launch)), new terminals
([glass](https://github.com/isene/glass)) and the wallpaper
([frame](https://github.com/isene/frame)). Each view is a file in
[`views/`](views/), and `tools/views` puts it on:

```
views              # the views there are, the one in use marked
views lcars        # put the LCARS view on
views off          # back to each program's own look
views toggle lcars # for a key: bind Mod4+Shift+l exec views toggle lcars
```

Two views come with it:

- **lcars**: black letters on bars of orange, peach, lilac and blue, like
  the screens in Star Trek.
- **matrix**: green letters on black, strands of katakana down the
  launcher and on the bar, and the code raining on the wallpaper. New
  terminals turn every app green, pictures too, and with the beam-in on
  a new window arrives as falling code. Make the
  wallpaper once with `tools/matrix-wall WIDTH HEIGHT`, at your screen's
  size.

A section goes at the end of that program's settings file, between two
marked lines, and `views off` takes them out again. Nothing runs between
switches. To make a new view, copy [`views/lcars`](views/lcars) and change
the colours.

## Why "Fe₂O₃"?

Rust the language was actually named after a family of fungi (Pucciniales, plant pathogens "over-engineered for survival" per Graydon Hoare). The iron-oxide association came later, through the visual rhyme with what those fungi look like on a leaf. Fe₂O₃ is that iron oxide: what happens when iron meets oxygen meets time. This is the terminal-facing half of that toolkit.

Every tool is a feature port of a long-running Ruby original, rewritten for speed, single-binary distribution, and async-first UI behavior.

## License

All tools in the suite are public domain (Unlicense). Borrow or steal whatever you want.

— [Geir Isene](https://isene.com)

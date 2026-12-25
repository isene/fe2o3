# Fe₂O₃ — Rust Terminal Suite (umbrella)

This repo is the **landing page and suite-level docs** for the Fe₂O₃
family of Rust terminal tools. There is no Rust code here — the actual
code lives in sibling repos (one per binary, plus shared libraries).

Public landing page: <https://isene.org/fe2o3/>

## Suite members

### Apps (one repo per binary)
| Tool | Repo | Role |
|---|---|---|
| rush    | <https://github.com/isene/rush>    | Interactive shell |
| pointer | <https://github.com/isene/pointer> | File manager |
| kastrup | <https://github.com/isene/kastrup> | Messaging hub (email, RSS, chat) |
| scribe  | <https://github.com/isene/scribe>  | Modal text editor for writers |
| folio | <https://github.com/isene/folio> | Terminal PDF reader (text / page / split modes, source-aware editing, corpus search) |
| scroll  | <https://github.com/isene/scroll>  | Terminal web browser |
| gazette | <https://github.com/isene/gazette> | Daily news digest reader (server-side Claude → ~/.news → TUI) |
| tock    | <https://github.com/isene/tock>    | Calendar with ephemeris |
| astro   | <https://github.com/isene/astro>   | Astronomy panel + telescope/eyepiece catalog |
| watchit | <https://github.com/isene/watchit> | Movie / series browser |
| torii   | <https://github.com/isene/torii>   | Captive-portal listener (NetworkManager → Firefox) |
| crush   | <https://github.com/isene/crush>   | Configuration TUI for rush |
| prism   | <https://github.com/isene/prism>   | TUI color picker (FG/BG slots, RGB+HSV, WCAG contrast) |
| fonts   | <https://github.com/isene/fonts>   | TUI font picker with live previews (via glyph); returns family + size — used by scribe `\F` |
| amar    | <https://github.com/isene/amar>    | Amar RPG companion (5-tab TUI: Inspire, Forge, Campaign, Session, Lore — honors d6gaming.org canon) |
| tune    | <https://github.com/isene/tune>    | Spotify Connect controller (search, library, queue, devices, transport), plus local music files and internet radio through mpv |
| library | <https://github.com/isene/library> | Generative personal library (curate a shelf of books that should exist, then have them written and read aloud; pairs with nomad `books`) |
| rpnx    | <https://github.com/isene/rpnx>    | RPN / XRPN scientific calculator (HP-41 stack, cycling shift pages, runs XRPN programs; shares fe2o3-rpnx-core with the nomad rpnx app; scribe `=` inserts its result) |
| moon | <https://github.com/isene/moon> | The Moon as it looks tonight (near side from NASA's LRO map, lit for the phase, a strip of the days around it, and a zoomable map with the features named; all in real pixels through glow where the terminal shows images, braille and half-blocks elsewhere) |
| stars   | <https://github.com/isene/stars>   | Hertzsprung-Russell diagram explorer (461 named stars from HYG + Wikidata in their black-body colours, schematic evolutionary tracks, article per star, real pixels where the terminal shows images, cached at ~/.stars/) |
| exoplanets | <https://github.com/isene/exoplanets> | The known exoplanets (6,309 worlds by orbit and size, systems, habitable zones) |
| elements | <https://github.com/isene/elements> | Periodic table explorer (118 + hypothesized 119–126, full Wikipedia article per element, cached at ~/.elements/) |
| isotopes | <https://github.com/isene/isotopes> | Chart of the nuclides (3,386 isotopes from the IAEA table, decay modes, half-lives, decay chains, the whole chart in real pixels where the terminal shows images) |
| particles | <https://github.com/isene/particles> | Standard Model explorer (17 fundamental particles + proton/neutron with PDG values, and a 3D zoom atom → nucleus → nucleon → quark, real pixels where the terminal shows images) |
| circuit | <https://github.com/isene/circuit> | Electronics bench (wire up batteries, resistors, capacitors, LEDs, switches, transistors and logic chips, watch every voltage live, with challenges from an LED to a stopwatch) |
| fractal | <https://github.com/isene/fractal> | Chaos and fractals in real pixels, braille where the terminal has none (Mandelbrot, Julia, logistic map, Lorenz, Hénon) |
| fleet | <https://github.com/isene/fleet> | Claude Code mission control (session states, workspace jump, inbox watch, message bus) |
| hl2web | <https://github.com/isene/hl2web> | HyperList to interactive HTML (folding, search, references) |
| hypergraph | <https://github.com/isene/hypergraph> | HyperList to graph (Graphviz; states or transitions, themes, PNG/SVG/PDF/HTML) |
| beam | <https://github.com/isene/beam> | Remote control for the presentation workspace (shows any window on WS10) |
| yank | <https://github.com/isene/yank> | Clipboard history that pastes back into the previous window (replaces copyq) |
| gambit | <https://github.com/isene/gambit> | Chess against a language model (claude -p by default, or any API key; the rules in full, proven by perft counts) |
| funkeys | <https://github.com/isene/funkey> | Game picker: the funkey games as cards with screenshots, Enter plays one (lives in the funkey repo beside the games; a release there carries the picker and all six games) |
| alchemy | <https://github.com/isene/alchemy> | Chemistry bench (pour reagents together and watch the colour, the precipitate, the gas and the salt left behind; flame tests and the iodine clock; the bench in real pixels where the terminal shows images) |
| gaze | <https://github.com/isene/gaze> | Web browser around WebKitGTK (qutebrowser keys, Firefox-style tab groups, saved logins in one encrypted file, dark pages, Ctrl-f for the page alone) |
| universe | <https://github.com/isene/universe> | Every scale of the universe (37 rungs from the quantum foam to the cosmic web, each drawn in real pixels, with a ruler from 10⁻³⁵ to 10²⁷ metres) |
| hush | <https://github.com/isene/hush> | A call that sends nothing while you are quiet (Opus for the voice, H.264 on the graphics chip for the picture, both gated) |
| roam | <https://github.com/isene/roam> | Wi-Fi and VPN in the terminal (join, leave, forget, rescan, radio, VPNs), straight to NetworkManager over D-Bus; replaces nm-applet |
| launch | <https://github.com/isene/launch> | App launcher: your helpers from ~/.launch above, every program below, one search for both; replaces rofi |
| herald | <https://github.com/isene/herald> | Desktop notifications over D-Bus: boxes at the top right, coloured by urgency, closed by timeout, click or Ctrl+Space; replaces dunst |
| gluon | <https://github.com/isene/gluon> | Mail, calendar, tasks and Claude in one app (a Home tab with unread mail, the agenda and tasks over a Claude pane; kastrup, tock and ~/.tasks/todo.hl as tabs) |
| deck | <https://github.com/isene/deck> | A paned front for Claude Code (answers, a tool log and a status line; resumes a session by its bookmark tag; the Claude pane in gluon) |
| fx | <https://github.com/isene/fx> | Views and effects of the desktop with tick boxes (LCARS, the transporter beam-in); one key instead of one per effect |
| galaxy | <https://github.com/isene/galaxy> | Your repos as a spiral galaxy (a star per repo, sized by its code, coloured by its language, flaring on a commit; Enter opens it in pointer) |
| computer | <https://github.com/isene/computer> | Voice control (hold a key, speak, and Claude switches workspaces, starts apps or answers) |
| lookout | <https://github.com/isene/lookout> | Server checks as statuses and graphs (green, amber or red per server, a graph per check, from fleet's checkup log over ssh) |
| vault | <https://github.com/isene/vault> | Passwords in one encrypted file (find by typing, Enter copies for one paste and the clipboard empties itself, tags as tabs; the same file the gaze browser and its phone half fill logins from) |
| coaching | <https://github.com/isene/coaching> | The people you coach (a card with picture and CV, goals, a roadmap, a timeline of notes and the tock calendar for each; the page takes the person's colour) |
| dm41 | <https://github.com/isene/dm41> | Shows a DM41X calculator's programs, registers, flags and X-Memory files, and saves edited programs as .raw files |
| indi | <https://github.com/isene/indi> | Telescope gear through an INDI server (focuser, mount with go-to by name, camera pictures with stars and HFR, live stacking, tonight's plan from Claude, every driver setting) |
| neon | <https://github.com/isene/neon> | A folder as a neon city at night in 3D (files as towers, folders as gates with a tunnel behind them), or as a star system a starship flies through (t); Ctrl+W in pointer, built on funkey |
| earth | <https://github.com/isene/earth> | The Earth through 4.5 billion years (drifting continents on 109 old maps, impacts, extinctions, the spread of people, the states of history from 3400 BC, and this week's earthquakes from the USGS; real pixels where the terminal shows images) |
| findings | <https://github.com/isene/findings> | Looks for what nobody reported in public raw data (Kepler brightness curves first; faults, known findings and chance are thrown out, and the share of known planets found again is the trust) |
| ferry | <https://github.com/isene/ferry> | Folder sync through one relay you run (sealed on each device, every delete kept for 30 days, one command to add a folder); replaces Syncthing |

### Archived (don't modify)
| Tool | Repo | Replaced by |
|---|---|---|
| nova  | <https://github.com/isene/nova>  | astro (Sky mode) |
| scope | <https://github.com/isene/scope> | astro (Gear mode) |
| hyper | <https://github.com/isene/hyper> | scribe (full hyperlist.vim parity since v0.1.28) |

### Shared libraries
| Crate (crates.io) | Lib name (`use`) | Repo | Role |
|---|---|---|---|
| `fe2o3-crust` | `crust` | <https://github.com/isene/crust> | TUI panes, ANSI, scroll regions, editline |
| `fe2o3-glow`  | `glow`  | <https://github.com/isene/glow>  | Inline images (kitty / sixel / w3m / chafa / braille) |
| `fe2o3-orbit` | `orbit` | <https://github.com/isene/orbit> | Moon phases, ephemeris, sun/planet positions |
| `fe2o3-highlight` | `highlight` | <https://github.com/isene/highlight> | Theme-aware syntax highlighter (~18 langs + HL/MD/LaTeX/email) |
| `fe2o3-starmap` | `starmap` | <https://github.com/isene/starmap> | The naked-eye sky, real pixels through glow or braille, star colours from each star's temperature: 9,096 stars (Yale BSC + Hipparcos distances), constellation figures, horizon + hemisphere projections, interactive star picker |
| `plot` | `plot` | <https://github.com/isene/plot> | Terminal charts (sparkline / line / candle / bar) |
| `fe2o3-rpnx-core` | `rpnx_core` | <https://github.com/isene/rpnx-core> | RPN / XRPN calculator engine (shared by rpnx TUI + RPNx phone app; optional `uniffi` feature) |
| `fe2o3-mail` | `mail` | <https://github.com/isene/mail> | Email plumbing: MIME (QP, base64, RFC 2047, multipart walk), HTML-to-text, and cross-device read state. Shared by kastrup + the nomad mail app |
| `fe2o3-feed` | `feed` | <https://github.com/isene/feed> | RSS / Atom parsing, no I/O. Shared by kastrup + the nomad kastrup app |
| `fe2o3-ferrite` | `ferrite` | <https://github.com/isene/ferrite> | Embedded SQL database, tables in memory, log + snapshot on disk. Built to beat SQLite on small reads and writes; the bench in its repo is the authority. Not a launcher app: it is a library. First user is tock |
| `fe2o3-still` | `still` | <https://github.com/isene/still> | Test what a terminal program costs while it waits: runs it on a pty, counts CPU time and wake-ups, sends keys and a resize, takes the terminal away. A library for tests and the command `still <program>`. Linux only |
| `fe2o3-funkey` | `funkey` | <https://github.com/isene/funkey> | Game engine for the terminal (battery rules waived for games). A pixel Frame shown as half-block cells or as real pixels through kitty graphics, Input with exact key holds where the terminal reports releases, a fixed-step run loop with a pause that costs nothing (a game returns `Flow::Pause`; a window left pauses by itself), a top ten with initials for a game (`scores::record`), Sprite (rows or PNG), Tilemap and Body physics, two fonts, particles, Audio (a mixer with WAV, Doom and synthesized samples and tunes), a software 3D Raster, a textured Scene painted on every core (textures with holes and mip levels, a light per corner, sphere culling, fog, a sky), a WAD loader and a sector/BSP renderer, and a script runner for terminal-free tests and films. Examples: `climb`, `jumpman` (Jumpman Junior in spirit, five levels), `invaders` (Space Invaders in spirit), `drive` (packages against the clock, in 3D), `soar` (a flight over ray-cast fractal mountains), `castle` (a walk to a textured castle) and `doom` (the full game on any Doom WAD). `funkeys` picks a game. The crate version is the engine's; each game has its own version and tag. Landing page with the games: <https://isene.org/funkey/> |

Local clones live beside this repo, one folder per name (`../<name>/`).

## Design goal hierarchy (binding for every member project)

In strict priority order:

1. **No wasted CPU cycles.** Gate every feature so its code path is fully
   cold when not in use. Compare target state to last-applied state before
   doing X11 / file / syscall work. Don't fire-and-forget work whose result
   is identical to what's already on screen / disk.
2. **Lightning fast.** Microsecond startup, instantaneous user feedback.
   No interpreters in the hot path. Cache anything that doesn't change
   between invocations. Single-digit-ms is fine; double-digit-ms wants
   justification.
3. **More battery life.** Polling, waking, or spawning subprocesses on a
   timer is suspect. Prefer filesystem watches / sysfs reads to forks;
   prefer `stat()` to `fork()`.

When in doubt: measure. `time` the command, check syscall count with
`strace -c`, profile if it's tight.

## Where the deep knowledge lives

The `fe2o3` Claude skill (`~/.claude/skills/fe2o3/SKILL.md`) carries the
hard-won lessons that matter when working in this codebase:

- Kitty graphics protocol traps (image data freed when last placement is
  deleted, cell-aligned padding to avoid stretching, `z=1` vs text overdraw)
- UTF-8 byte vs char boundary correctness (editline cursor,
  `decode_quoted_printable`)
- `regex` crate has NO backreferences
- MIME multipart cascade and HTML rendering pipeline (kastrup)
- OSC 8 hyperlink state across `wrap_lines` / `truncate_ansi` (crust)
- Per-app quirks (rush startup perf, pointer reload-and-render,
  kastrup `get_display_content`, scroll DEC-region image handling, etc.)

The skill is auto-suggested when working on any Fe2O3 project (file path
patterns + keyword triggers in `~/.claude/skills/skill-rules.json`).

## No hand-rolled ANSI

Every escape sequence in the suite comes from **crust** (`style::*`,
`Cursor::*`, `seq::*`, `Crust::*`). `glow` is the only exception, for
the kitty graphics protocol. If crust can't express what you need, add
it to crust, bump, ship, then use it. Raw literals are acceptable only
for byte-level input matching and parsers that skip over SGR runs.

See the tree-wide `../CLAUDE.md` for the full helper map.

## Claude in an app: Ctrl+A

Every app that talks to Claude opens a full `claude` session about what
is on screen on **Ctrl+A**, through `crust::claude_session(app, intro,
context)`: the context goes to a file only the user can read, the
terminal comes back afterwards, the caller repaints. A quick in-app
question (`c`) or a one-shot answer (`I`) may sit beside it. gaze, a window app, opens the session in a new terminal window (`terminal`
in its config). An app
without Claude leaves Ctrl+A unbound. In scribe, vim's increment moved
from Ctrl+A to Alt+X.

## Build pattern (every project)

```bash
PATH="/usr/bin:$PATH" cargo build --release
```

The `PATH` prefix avoids `~/bin/cc` (the Claude Code session launcher)
shadowing the C compiler that Rust's build scripts call out to.

## Symlinks, not hardlinks

`~/bin/<tool>` is a **symlink** to `<repo>/target/release/<tool>`. Never
a hardlink (the user's setup uses symlinks everywhere). After
`cargo build --release`, `~/bin/<tool>` is automatically up-to-date.
Verify with `readlink -f`.

## Crates.io publishing convention

The libraries publish under prefixed crate names but expose the short
import name via `[lib]`:

```toml
[package]
name = "fe2o3-crust"   # crates.io
[lib]
name = "crust"          # use crust::...
```

App `Cargo.toml` files reference them via local-path AND the published
package name:

```toml
[dependencies]
crust = { version = "0.1", path = "../crust", package = "fe2o3-crust" }
glow  = { version = "0.1", path = "../glow",  package = "fe2o3-glow" }
```

When publishing a new lib version, dependent app `Cargo.lock` files need
a refresh build to pick it up.

## Release flow

Most apps have a `release.yml` workflow that auto-builds and publishes a
GitHub release on tag push. Don't manually `gh release create` for those
apps — it'll race with the workflow.

```bash
# Bump version in Cargo.toml
PATH="/usr/bin:$PATH" cargo build --release
git add Cargo.toml Cargo.lock src/...
git commit -m "Subject (vX.Y.Z)"
git tag vX.Y.Z
git push origin master
git push origin vX.Y.Z
```

Apps without `release.yml` (currently: glow, crust): tag + push, then
manual `gh release create` only if a binary asset is needed.

The Linux release binaries are static (musl targets), so they run on any
distribution. `gh workflow run release.yml -R isene/<app>` builds the
latest release's binaries again, from its tag, with no new version.
Exceptions that stay dynamic: gaze, hush, tune (system libraries) and
scroll (BoringSSL). kastrup and tock are static on x86_64 only, since
SQLite's C code needs a musl C compiler, and there is none for ARM on the
runner. Code that must build three ways (glibc, musl, macOS) cannot name
C types that differ between them: cast an ioctl request with `as _`.
funkey and CC-sessions build against glibc too. Every glibc build runs on
`ubuntu-24.04`, never `ubuntu-latest`: that is 26.04 since late 2026, and
its glibc 2.43 keeps a binary off Debian 13 and Ubuntu 24.04.

## Adding an app to the suite

Do not hand-edit the six places an app has to appear. Run:

```bash
tools/add-app <name> --kind "<one phrase>" --group <Daily drivers|Claude|Desk|Science|Media|Play|System> \
  --blurb "<one line for the launcher>" --desc "<a paragraph for the landing page>" \
  --role "<a sentence for the two tables>"
```

Every new app goes through it, so it reaches the launcher, this landing
page and the software page together. It writes:
- the row in `src/apps.rs` (at the end of its group) and the `LOGOS`
  entry, with `img/logos/<name>.png` rendered from `<app>/img/<name>.svg`;
- the rows in `README.md` and in this file;
- the landing-page card in its group, with the app count bumped;
- `<app>/.github/workflows/release.yml` if the app repo has none;
- the GitHub topics (fe2o3, the group's tag, `--topics messaging,ai`);
- the card on isene.org/software, in `../isene.github.io/_projects.json`.

It is idempotent, so re-running after drawing the logo picks up only
what is missing. `--check` is a dry run. Re-run it after the app's first
release: only then does it join the README's download loop. Afterwards:
`cargo build --release` here, then commit this repo, the app repo and
isene.github.io.

## Editing this repo

- README.md is the public landing page (rendered at the GitHub Pages URL
  above). Keep it user-facing and free of Claude-specific notes.
- `docs/` holds suite-level documentation, images, and the GitHub Pages
  source.
- Per-project notes belong in the **member project's** `CLAUDE.md`, not
  here.

# Design system

The rules this site follows. Any change, by me or by a coding assistant, should use these tokens instead of inventing new ones. The values live in `:root` in `assets/css/styles.css`.

Format after [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md).

## Direction

An editorial engineering portfolio: it should read like a well-set technical report, not a product landing page. Solid white, near-black text, one muted ink-blue accent. Hierarchy comes from type size, spacing and thin rules. Real CAD renders, plots and drawings provide the visual identity; there is no decorative graphics layer.

One light theme only. The only dark surface is the `--plate` behind the transparent CAD render, so the light-grey part stays visible.

## Color

| Token | Value | Use |
|---|---|---|
| `--paper` | `#ffffff` | Page background |
| `--paper-2` | `#f2f5f8` | Selected table row, equation blocks |
| `--plate` | `#2b2a27` | Backdrop for the transparent heat sink render and 3D viewer only |
| `--ink` | `#1c1b19` | Headings, strong text, section rules |
| `--ink-2` | `#45423c` | Body text |
| `--muted` | `#52606d` | Captions, metadata, dates |
| `--rule` | `#d9e0e7` | Hairlines between rows |
| `--rule-strong` | `#b8c3cf` | Boxes around notes, path steps, files list |
| `--accent` | `#2d4a6b` | Links, "assumed" values |
| `--accent-hover` | `#1b3350` | Link hover |

Text token contrast on the solid white background was checked against WCAG AA (4.5:1) in Dec 2026.

## Type

| Role | Family | Notes |
|---|---|---|
| Major headings (h1, h2, feature title) | Source Serif 4, 600 | `--serif` |
| Body and interface | Source Sans 3, 400 / 600, italic 400 | `--sans` |
| Notation only (equations) | system monospace stack | `--mono` |
| Labels, dates, nav, table heads, figure numbers, buttons | Courier Prime 400 | `--type`. The "typed" layer: anything that is a label, date, number or control. Labels end in a colon (`Objective:`), case-study chapters carry typed numbers (`01`–`08`), buttons read `[Angled]`, `[x] Section cut`, `Read the case study →`. Colons, numbers, brackets and arrow are CSS with empty alt text, so screen readers skip them |

- Body `--text`: 1.125rem (18px); 1.0625rem (17px) under 600px.
- Small text `--small`: 1rem (16px). Nothing on the site is set smaller than 16px.
- Prose measure `--measure`: 40rem. Page width `--wide`: 70rem.
- Fonts load from Google Fonts with `display=swap`; all three families are SIL Open Font License.

## Layout patterns

Each kind of content has its own shape. There are no repeated rounded cards.

| Content | Pattern |
|---|---|
| Header | Name (home link) left, four text links right. Wraps to two short lines on phones; 44px tap targets |
| Intro | Name wordmark, plain engineering description, availability, direct resume/email/LinkedIn links. The CAD gallery is linked from the header and projects. |
| Featured project | Two columns: render on the plate (7fr) and a definition list of objective / contribution / result (5fr) |
| Other projects | Ruled rows: title and context on the left (15rem), problem / contribution / status on the right |
| Experience | Compact ordered list of ruled rows near the top of the homepage; role and one short description. Skills and honors are expandable. |
| Tools | Ruled table linking each tool to the place it was used. On phones each tool becomes a stacked block |
| Contact | Short About paragraph next to a labelled list of links |
| Case study | Title and lede, render plus a facts box, an in-page contents list, then numbered chapters in a fixed order (problem, role, approach, decisions, analysis, simulation/testing, results/limitations, next) |
| Tables | Rules only, tabular numbers, the chosen option shaded with `--paper-2` |
| Figures | Numbered captions that say what the figure shows and where its numbers come from |

Breakpoints: 860px (two columns collapse to one; the render is capped at 26rem tall) and 600px (smaller body text, stacked tools table).

## Interaction

- The site works without JavaScript. `main.js` only adds keyboard stops to tables that scroll sideways and loads the 3D viewer on request.
- Case study: the 3D viewer (three.js r164, about 0.7 MB with the STL) loads only after `[Rotate in 3D]` is pressed. That button is hidden until JavaScript runs, so it never appears as a dead control. After loading, focus moves to the model; arrow keys rotate, R resets.
- Homepage: the heat sink turns slowly (one turn per 24 s) after the page has loaded and the render is near the screen. It stops while off screen, in a hidden tab, or while being dragged. `[Pause rotation]` stops it (WCAG 2.2.2). With reduced motion or Save-Data it stays a still render until `[Rotate]` is pressed. It uses `dfma-heatsink-body.stl`, the same model without the separate 38 mm plate.
- Smooth scrolling only under `prefers-reduced-motion: no-preference`. The turntable above is the only other motion.
- Jumping to a case-study chapter marks its heading with a highlighter band (`--mark`, `#f1e3a4`).
- Focus: 2px outline in `--accent` on every link, button and focusable region (white on the dark 3D canvas).

## Not used

Filled buttons outside the primary homepage resume action, blueprint grids, crosshairs, HUD graphics, neon, gradients, glows, glassmorphism, giant hero sections, skill percentages, counters, badge walls, typewriter text, scroll hijacking, custom cursors, decorative animation (including typing effects; the typewriter feel comes from type only), stock or AI imagery, a dark-mode toggle.

## References

Looked at before the October 2026 editorial redesign. They were inputs, not templates: no code or assets were copied. Source was read from a local clone; the live demo sites could not be opened from the environment used for the redesign.

| Reference | License | What this site takes from it |
|---|---|---|
| [pacocoursey/paco](https://github.com/pacocoursey/paco) (commit e011620) | `package.json` declares MIT; the repo has no LICENSE file | The restraint: the name as the page title and one plain paragraph with inline links as the whole introduction |
| [TimWitzdam/astro-minimal-portfolio-template](https://github.com/TimWitzdam/astro-minimal-portfolio-template) (commit ff91800) | MIT | Compact text header, and experience entries that keep title, organization and dates as separate fields |
| [moeyua/astro-theme-typography](https://github.com/moeyua/astro-theme-typography) (commit 162ca9c) | MIT | Serif headings over a Source Sans interface face, and a single dark-blue accent (its default `primary` is `#2e405b`; this site uses `#2d4a6b`) |
| [lowinertia/free-to-engineer-portfolio-template](https://github.com/lowinertia/free-to-engineer-portfolio-template) (commit 2329b96) | CC0 1.0 | One page per project in a fixed section order, separating what was asked, what I did and what came out |
| [quoteunquoteapps/CourierPrime](https://github.com/quoteunquoteapps/CourierPrime) (commit 7fd585a) | SIL OFL 1.1 | The typed-layer face, served from Google Fonts |
| [riggraz/no-style-please](https://github.com/riggraz/no-style-please) (commit 2f8dba2) | MIT | Monospace metadata, typed characters as structure (its `/////` dividers became typed chapter numbers here), and highlighting the `:target` you jumped to |
| [edwardtufte/tufte-css](https://github.com/edwardtufte/tufte-css) (commit b5d7b7b) | MIT | Captions that explain the figure and say where its numbers come from |
| [iaolo/iA-Fonts](https://github.com/iaolo/iA-Fonts) (commit c658867) | OFL, plus iA usage guidelines | Looked at and **not used**: its guidelines ask that themes not imitate iA Writer, so the typewriter face is Courier Prime instead |

Earlier references (bchiang7/v4, MIT MechE Communication Lab guide, BU ENG portfolio guide, three-cad-viewer) are listed in `SOURCES.md`.

## Gallery restoration (December 2026)

Use the existing CAD viewer and actual model geometry, not decorative graphics. Rotation is off by default; separate controls select models. The source library stays editable; the release script emits only individually selected non-employer model records and their assets. The two initial selections are identified as coursework and student-club work in existing repository metadata. This is not a legal clearance determination.

Design references: [MIT MechE portfolio guide](https://mitcommlab.mit.edu/meche/commkit/portfolio/), [NN/g minimalist design](https://www.nngroup.com/articles/aesthetic-minimalist-design/), [three.js GLTFLoader](https://threejs.org/docs/pages/GLTFLoader.html).

## Recruiter-facing evidence (December 2026)

Restore the existing academic heat-sink case study and its six referenced coursework figures; the homepage featured image, caption, summary, metrics and link are managed in the project editor. Keep prediction separate from experiment. The case study links to the existing gallery; unreviewed downloadable reports and extra CAD files are not in the release. Collapse design credits rather than letting them compete with the work. References: MIT [MechE portfolio](https://mitcommlab.mit.edu/meche/commkit/portfolio/) and [AeroAstro portfolio](https://mitcommlab.mit.edu/aeroastro/commkit/portfolios/).

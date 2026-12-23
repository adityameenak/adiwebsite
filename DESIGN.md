# Design notes — adityam.page

The established look. Refinements keep all of this; values live in `src/index.css`.

## Character
A researcher's personal site: warm paper, dark ink, Aggie maroon. Quiet, specific, built around the work.

## Color
- Light: a light, near-neutral cream `--bg` (#faf8f4), ink `--ink`, maroon `--accent`. Dark: warm charcoal with a soft coral accent.
- Maroon marks labels, organizations, results and interaction.
- `--heat` is for temperature data only, never interface.
- `--faint` is for decoration and diagram lines. Text uses `--muted` or darker.

## Type
- Newsreader: name, section titles, role and project titles, key figures.
- Newsreader also sets article text, at 19px in a 720px column.
- Geist: body text and controls, plus tables, captions and references in articles.
- Geist Mono: dates, metadata and short label captions (a photo's place), at `--type-meta`. Captions that are sentences use Geist.
- Sizes come from the `--type-*` tokens: page title, feature (school, role on /experience), section, row. Serif titles stay regular weight; size and space make the hierarchy. Descriptions use `--type-body`, links inside an entry `--type-action`.

## Layout
- One 1080px frame; article pages widen to 1120px for the contents rail. Inner pages open with a serif title, one line of description and a hairline.
- Home sections are ruled lists: title and link in a 172px left column, content on the right. No description.
- Lists are separated by hairlines, not boxed in cards.
- Two hairlines: `--rule-section` opens a section, the lighter `--rule` separates rows inside it.
- Vertical rhythm uses `--section-gap` (up to 40px), `--section-top` and `--row-gap` (16px either side of a rule). Between a heading and its description, 6–8px; between related elements, 12–16px; between unruled entries, 24px.
- A home section's title shares a baseline with the first line beside it (`--baseline-nudge`).
- Hero: name and intro beside the portrait, then the "Now" line.
- Home order: hero, experience (industry), research, selected projects, writing, education, photography, contact footer.
- Research sits in two columns on the project index's grid; each entry links to its case study and walkthrough.
- Home education is school and degree only.
- Home summarizes. Case studies, walkthroughs, coursework and the full project list live on their own pages.
- Articles: contents rail on the left from 1120px, a disclosure below that. Wide figures extend to the right.
- Radii: 4px chips and inline code, 6px controls, 10px cards and images. Pills only for floating buttons.
- Depth comes from hairlines and tone, not shadows. The open assistant panel is the exception.

## Intentional choices (keep)
- Typed-name intro with a maroon bar, once per session, skippable, off with reduced motion.
- "Watch how it works" walkthroughs and hand-drawn schematic diagrams.
- Drifting photography strip with place captions and faded edges.
- Maroon top edge on the walkthrough dialog.
- Ghost company logos that turn maroon on hover.
- Monogram that tilts on hover.
- One gentle rise-in per section.

## Interaction
- Hover lift or image zoom only on things that can be clicked.
- Focus: 2px accent outline, 2px away, everywhere.
- Color changes take `--hover` (160ms); anything that moves or grows takes `--move` (240ms, `--ease-out`). The intro keeps its own timing.
- Links in running text are always underlined. Titles and action links have none at rest; it fades in on hover.
- Header links, Resume included, are plain text: hover darkens them and draws a quiet rule. Maroon and its underline mark the current page only. The article contents rail works the same way.

## Articles
- Header: back link, title, description, one line of metadata. No cover image.
- Math and code render at build time. Code uses maroon for keywords and one olive for values.
- Plots with a white background sit on a white mat in both themes. Interactive figures use the color tokens.
- Figures, tables and equations number themselves. Equation numbers are muted; tables close with a firmer rule.
- A number and its unit never split across lines (`rehypeUnitSpaces` in `build/writing.js`).
- Authoring guide: `src/content/writing/README.md`.

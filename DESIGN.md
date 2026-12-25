# Design notes — adityam.page

The established look. Refinements keep all of this; values live in `src/index.css`.

## Character
A researcher's personal site: warm paper, dark ink, Aggie maroon. Quiet, specific, built around the work.

## Color
- Light: a light, near-neutral cream `--bg` (#faf8f4), ink `--ink`, maroon `--accent`. Dark: warm charcoal with a soft coral accent.
- Maroon marks labels, organizations, results, hover and the current page. Links that lead on (case study, all projects, a paper inside a project) are maroon at rest; minor ones (watch, the index's paper and code links) rest in `--muted` until hover.
- `--heat` is for temperature data only, never interface.
- `--faint` is for decoration and diagram lines. Text uses `--muted` or darker.

## Type
- Newsreader: name, section titles, role and project titles, key figures.
- Newsreader also sets article text, at 19px in a 720px column.
- Geist: body text and controls, plus tables, captions and references in articles.
- Geist Mono: dates, metadata and short label captions (a photo's place), at `--type-meta`. Captions that are sentences use Geist.
- Sizes come from the `--type-*` tokens: page title, feature (school, role on /experience), section, row. Page, section and feature titles are regular weight; row titles are medium, so entries lead their section. Descriptions use `--type-body`, links inside an entry `--type-action`.

## Layout
- One 1080px frame; article pages widen to 1120px for the contents rail. Inner pages open with a serif title, one line of description and a hairline.
- Home sections open with a hairline: title and link in a 172px left column, content on the right. No description.
- Hairlines separate sections only. Entries inside a section are separated by space, never a rule or a card.
- Vertical rhythm uses `--section-gap` (40–56px), `--section-top` (24px) and `--entry-gap` (32px between entries). Title to organization, 4px; heading to description, 8px; text to its links, 12px.
- A home section's title shares a baseline with the first line beside it (`--baseline-nudge`).
- Hero: name and intro beside the portrait, then straight into Experience.
- Home order: hero, experience (industry), research, selected projects, writing, education, photography, contact footer.
- Experience and Research share one row (`RoleEntry`): title, organization, summary and links on the left; dates and logo in a right column (`--side-col`). Writing puts its dates in the same column.
- Projects sit in two columns with an 80px drawing aligned to the title; metadata and links share one quiet line.
- Home education is school and degree only.
- Home summarizes. Case studies, walkthroughs, coursework and the full project list live on their own pages.
- Articles: contents rail on the left from 1120px, a disclosure below that. Wide figures extend to the right.
- Radii: 4px chips and inline code, 6px controls, 10px cards and images. Pills only for the floating assistant button, which is small and muted, and just its mark on phones.
- Depth comes from hairlines and tone, not shadows. The open assistant panel is the exception.

## Intentional choices (keep)
- "Watch how it works" walkthroughs and hand-drawn schematic diagrams.
- Drifting photography strip with place captions, held to the page frame (edge to edge on phones).
- Maroon top edge on the walkthrough dialog.
- Ghost company logos that turn maroon on hover.
- Monogram that tilts on hover.
- No entrance or scroll-triggered animation: content, diagrams included, is there on load. Diagrams draw in only inside a walkthrough.

## Interaction
- Hover lift or image zoom only on things that can be clicked.
- Focus: 2px accent outline, 2px away, everywhere.
- Color changes take `--hover` (160ms); anything that moves or grows takes `--move` (240ms, `--ease-out`).
- Links in article text are always underlined. The hero's interest links are maroon and underline on hover. Titles and action links have none at rest; it fades in on hover.
- Header links, Resume included, are plain text: hover darkens them and draws a quiet rule. Maroon and its underline mark the current page only. The article contents rail works the same way.

## Articles
- Header: back link, title, description, one line of metadata. No cover image.
- Math and code render at build time. Code uses maroon for keywords and one olive for values.
- Plots with a white background sit on a white mat in both themes. Interactive figures use the color tokens.
- Figures, tables and equations number themselves. Equation numbers are muted; tables close with a firmer rule.
- A number and its unit never split across lines (`rehypeUnitSpaces` in `build/writing.js`).
- Authoring guide: `src/content/writing/README.md`.

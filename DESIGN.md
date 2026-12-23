# Design notes — adityam.page

The established look. Refinements keep all of this; values live in `src/index.css`.

## Character
A researcher's personal site: warm paper, dark ink, Aggie maroon. Quiet, specific, built around the work.

## Color
- Light: paper `--bg`, ink `--ink`, maroon `--accent`. Dark: warm charcoal with a soft coral accent.
- Maroon marks labels, organizations, results and interaction.
- `--heat` is for temperature data only, never interface.
- `--faint` is for decoration and diagram lines. Text uses `--muted` or darker.

## Type
- Newsreader: name, section titles, role and project titles, key figures.
- Newsreader also sets article text, at 19px in a 720px column.
- Geist: body text and controls, plus tables, captions and references in articles.
- Geist Mono: dates, metadata, captions.
- Sizes come from the `--type-*` tokens: page title, feature (school, role on /experience), section, row. Serif titles stay regular weight; size and space make the hierarchy.

## Layout
- One 1080px frame; article pages widen to 1120px for the contents rail. Inner pages open with a serif title, one line of description and a hairline.
- Home sections are ruled lists: title and link in a 172px left column, content on the right. No description.
- Lists are separated by hairlines, not boxed in cards.
- Two hairlines: `--rule-section` opens a section, the lighter `--rule` separates rows inside it.
- Vertical rhythm uses `--section-gap`, `--section-top` and `--row-gap`.
- Hero: name and intro beside the portrait, plain text links, then the "Now" line.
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
- Focus: 2px accent outline.
- Color changes take `--hover` (160ms).
- Header links darken on hover; maroon and its underline mark the current page only.

## Articles
- Header: back link, title, description, one line of metadata. No cover image.
- Math and code render at build time. Code uses maroon for keywords and one olive for values.
- Plots with a white background sit on a white mat in both themes. Interactive figures use the color tokens.
- Figures and tables number themselves. Authoring guide: `src/content/writing/README.md`.

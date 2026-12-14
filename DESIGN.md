# Design notes — adityam.page

The established look. Refinements keep all of this; values live in `src/index.css`.

## Character
An editorial engineering portfolio: warm paper, dark ink, Aggie maroon. Quiet, specific, built around the work.

## Color
- Light: paper `--bg`, ink `--ink`, maroon `--accent`. Dark: warm charcoal with a soft coral accent.
- Maroon marks labels, organizations, results and interaction.
- `--heat` is for temperature data only, never interface.
- `--faint` is for decoration and diagram lines. Text uses `--muted` or darker.

## Type
- Newsreader: name, section titles, role and project titles, key figures.
- Geist: body text and controls.
- Geist Mono: dates, metadata, captions.

## Layout
- One 1120px frame. Sections open with a serif title, one line of description and a hairline.
- Hero: name and intro beside the portrait, then the "Now" line between two rules.
- Home order: hero, experience, projects, education, photography, contact footer.
- Radii: 6px controls, 10px cards and images. Pills only for tags, badges and floating buttons.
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

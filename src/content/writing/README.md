# Writing

Each `.mdx` file in this folder is one entry on `/writing`. The file name is the
address: `my-note.mdx` is published at `/writing/my-note`. There is nothing else
to register.

## Publish an article

1. Create `my-note.mdx` with the frontmatter below.
2. Put its images in `public/images/writing/my-note/`. Put data files and
   interactive components in a folder beside the article (`my-note/`).
3. Run `npm run dev` and open `/writing`. Drafts show there with a label.
4. Delete `draft: true`, then deploy. Drafts are left out of production builds
   completely, including the JavaScript.

```yaml
---
title: Article title            # required
date: 2027-01-15                # required, YYYY-MM-DD or YYYY-MM
description: One sentence.      # required, also used for link previews
category: Battery modeling      # optional
draft: true                     # optional
repository: https://github.com/…  # optional, shown as "Code"
dataset: https://…              # optional, shown as "Data"
report: /papers/….pdf           # optional, shown as "Report"
toc: false                      # optional; by default the contents list appears at 4+ sections
references:                     # optional, numbered in this order
  - id: feng2018
    text: Authors. Title. Journal (year).
    url: https://doi.org/…
---
```

Papers belong to their project first: link them in `ProjectsChapter.jsx` and
`projects/dossiers.jsx`. To list one in Writing as well, add an `.mdx` file with
`link: /papers/….pdf` and an empty body.

## Formatting

`switchable-thermal-barriers.mdx` is a draft that uses all of this.

| You want | Write |
| --- | --- |
| Inline or display math | `$k_\text{off}$`, or `$$` on its own lines; number it with `\tag{1}` |
| Code | a fenced block with a language; add `title="solver.py"` for a file name |
| Citation | `<Cite id="feng2018" />`, or several ids separated by spaces |
| Footnote | `text[^note]`, then `[^note]: The footnote.` |
| Figure | `<Figure src="…" alt="…" caption="…" width={1200} height={800} />`; add `wide` to go past the text column |
| Table with a caption | `<Figure kind="Table" caption="…">`, a Markdown table with blank lines around it, `</Figure>` |
| Interactive figure | `import Plot from './my-note/Plot'`, then put `<Plot />` inside a `<Figure>` |

In interactive figures, use the site's color variables (`var(--ink)`,
`var(--accent)` and so on) so both themes work.

The build stops with a clear message if a required field is missing, a citation
has no matching reference, or an equation can't be parsed.

## A structure for research sprints

Use what fits: background and motivation, research question, theory, hypothesis
or prediction, method, results, interpretation, limitations, future directions.
References are added at the end automatically.

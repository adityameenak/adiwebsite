import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import mdx from '@mdx-js/rollup'
import rehypeShiki from '@shikijs/rehype'
import { valueToEstree } from 'estree-util-value-to-estree'
import rehypeKatex from 'rehype-katex'
import rehypeSlug from 'rehype-slug'
import remarkFrontmatter from 'remark-frontmatter'
import remarkGfm from 'remark-gfm'
import remarkMath from 'remark-math'
import remarkMdxFrontmatter from 'remark-mdx-frontmatter'
import { createCssVariablesTheme } from 'shiki/core'
import { parse } from 'yaml'

/*
 * File-based publishing for /writing. Every src/content/writing/*.mdx file is
 * one entry; `virtual:writing` exports their metadata, newest first, plus a
 * loader for each body. See src/content/writing/README.md.
 */

const VIRTUAL_ID = 'virtual:writing'
const RESOLVED_ID = `\0${VIRTUAL_ID}`
const REQUIRED = ['title', 'date', 'description']

function readEntry(dir, file) {
  const slug = file.replace(/\.mdx$/, '')
  const source = readFileSync(path.join(dir, file), 'utf8')
  const front = source.match(/^---\r?\n([\s\S]*?)\r?\n---/)
  const meta = front ? parse(front[1]) : {}
  const fail = (message) => { throw new Error(`src/content/writing/${file}: ${message}`) }

  if (!/^[a-z0-9-]+$/.test(slug)) fail('file names may only use lowercase letters, digits and hyphens')
  for (const key of REQUIRED) if (!meta[key]) fail(`missing "${key}" in the frontmatter`)
  if (!/^\d{4}-\d{2}(-\d{2})?$/.test(meta.date)) fail('"date" must be YYYY-MM-DD or YYYY-MM')

  const known = new Set((meta.references || []).map((r) => r.id))
  for (const [, ids] of source.matchAll(/<Cite id="([^"]+)"/g)) {
    for (const id of ids.split(/\s+/)) if (!known.has(id)) fail(`<Cite> points to unknown reference "${id}"`)
  }

  const { title, date, description, category = null, draft = false, link = null } = meta
  return { slug, title, date, description, category, draft, link }
}

const readEntries = (dir, { drafts }) => readdirSync(dir)
  .filter((f) => f.endsWith('.mdx'))
  .map((f) => readEntry(dir, f))
  .filter((e) => drafts || !e.draft)
  .sort((a, b) => b.date.localeCompare(a.date))

/** Exports the article's h2 headings as `toc`. */
function rehypeToc() {
  const text = (node) => node.value ?? (node.children || []).map(text).join('')
  return (tree) => {
    const toc = tree.children
      .filter((n) => n.tagName === 'h2')
      .map((n) => ({ id: n.properties.id, text: text(n) }))
    const declaration = {
      type: 'VariableDeclaration',
      kind: 'const',
      declarations: [{ type: 'VariableDeclarator', id: { type: 'Identifier', name: 'toc' }, init: valueToEstree(toc) }],
    }
    const body = [{ type: 'ExportNamedDeclaration', declaration, specifiers: [], source: null }]
    tree.children.unshift({ type: 'mdxjsEsm', value: '', data: { estree: { type: 'Program', sourceType: 'module', body } } })
  }
}

const UNIT_SPACE = /(\d) (?=(?:°C|K|mm|m|s|Ah|kW|W|MJ)(?![A-Za-z]))/g

/** Keeps a number and its unit on one line, in text and figure captions. Code and math are left alone. */
function rehypeUnitSpaces() {
  const join = (s) => s.replace(UNIT_SPACE, '$1\u00a0')
  const visit = (node) => {
    if (node.tagName === 'code' || node.tagName === 'pre') return
    if (node.type === 'text') node.value = join(node.value)
    node.attributes?.forEach((a) => { if (a.name === 'caption' && typeof a.value === 'string') a.value = join(a.value) })
    node.children?.forEach(visit)
  }
  return visit
}

// Math and code are rendered here, at build time, so pages ship neither library.
const compileMdx = () => mdx({
  remarkPlugins: [remarkFrontmatter, remarkMdxFrontmatter, remarkGfm, remarkMath],
  remarkRehypeOptions: { footnoteLabel: 'Notes', footnoteLabelProperties: {} },
  rehypePlugins: [
    rehypeSlug,
    rehypeToc,
    rehypeUnitSpaces,
    [rehypeKatex, { strict: 'error', throwOnError: true }],
    [rehypeShiki, {
      theme: createCssVariablesTheme({ name: 'code-theme', variablePrefix: '--code-' }),
      lazy: true,
      fallbackLanguage: 'text',
      parseMetaString: (meta) => {
        const title = meta.match(/title="([^"]+)"/)
        return title ? { 'data-title': title[1] } : {}
      },
    }],
  ],
})

const escapeHtml = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/** index.html with one page's own title, description and URL, for link previews and crawlers. */
function pageHtml(html, { title, description, route, type }) {
  const t = escapeHtml(title)
  const d = escapeHtml(description)
  const meta = (key, value) => [new RegExp(`(<meta (?:name|property)="${key}" content=")[^"]*`), value]
  const url = (all) => all.replace(/\/?$/, route)
  return [
    meta('description', d), meta('og:title', t), meta('og:description', d), meta('og:type', type),
    meta('twitter:title', t), meta('twitter:description', d),
  ]
    .reduce((out, [pattern, value]) => out.replace(pattern, (_, open) => open + value), html)
    .replace(/<title>[^<]*/, () => `<title>${t}`)
    .replace(/(<link rel="canonical" href=")([^"]*)/, (_, open, href) => open + url(href))
    .replace(/(<meta (?:name|property)="(?:og|twitter):url" content=")([^"]*)/g, (_, open, href) => open + url(href))
    .replace(/\s*<link rel="preload" as="image"[^>]*>/, '')
}

function writingIndex() {
  let dir
  let isBuild
  const load = () => readEntries(dir, { drafts: !isBuild })

  return {
    name: 'writing-index',
    configResolved(config) {
      dir = path.join(config.root, 'src/content/writing')
      isBuild = config.command === 'build'
    },
    resolveId: (id) => (id === VIRTUAL_ID ? RESOLVED_ID : null),
    load(id) {
      if (id !== RESOLVED_ID) return null
      const items = load().map((entry) => {
        const body = entry.link ? 'null' : `() => import(${JSON.stringify(`/src/content/writing/${entry.slug}.mdx`)})`
        return `{ ...${JSON.stringify(entry)}, load: ${body} }`
      })
      return `export default [${items.join(',\n')}]`
    },
    configureServer(server) {
      let last = ''
      const refresh = (file) => {
        if (path.dirname(file) !== dir || !file.endsWith('.mdx')) return
        let next
        try { next = JSON.stringify(load()) } catch (err) { server.config.logger.error(err.message); return }
        if (next === last) return
        last = next
        const module = server.moduleGraph.getModuleById(RESOLVED_ID)
        if (module) server.moduleGraph.invalidateModule(module)
        server.ws.send({ type: 'full-reload' })
      }
      for (const event of ['add', 'unlink', 'change']) server.watcher.on(event, refresh)
    },
    // Static heads for /writing and each article. Vercel serves these files
    // before falling back to the SPA rewrite.
    writeBundle({ dir: outDir }) {
      const html = readFileSync(path.join(outDir, 'index.html'), 'utf8')
      const pages = [
        { route: '/writing', type: 'website', title: 'Writing | Aditya Meenakshisundaram', description: 'Research notes and computational experiments by Aditya Meenakshisundaram.' },
        ...load().filter((e) => !e.link).map((e) => ({
          route: `/writing/${e.slug}`, type: 'article', title: `${e.title} | Aditya Meenakshisundaram`, description: e.description,
        })),
      ]
      for (const page of pages) {
        mkdirSync(path.join(outDir, page.route), { recursive: true })
        writeFileSync(path.join(outDir, page.route, 'index.html'), pageHtml(html, page))
      }
    },
  }
}

export default function writing() {
  return [{ enforce: 'pre', ...compileMdx() }, writingIndex()]
}

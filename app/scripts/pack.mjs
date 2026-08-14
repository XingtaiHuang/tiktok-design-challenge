// Artifact wraps the published file in <!doctype html><head></head><body> at publish
// time, so the file we hand it must be content-only. This strips Vite's document
// wrapper down to: <title>, inlined <style>, the mount point, and the inlined bundle.
import { readFileSync, writeFileSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const html = readFileSync(resolve(root, 'dist/index.html'), 'utf8')

const pick = (src, re) => (src.match(re) ?? []).join('\n')
const head = html.match(/<head[^>]*>([\s\S]*?)<\/head>/i)?.[1] ?? ''
const body = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i)?.[1] ?? ''

const title = head.match(/<title>[\s\S]*?<\/title>/i)?.[0] ?? '<title>FYP Quick Reply</title>'
// singlefile inlines both <style> and <script> into <head>; the mount point is in <body>.
const styles = pick(head, /<style[\s\S]*?<\/style>/gi)
const headScripts = pick(head, /<script[\s\S]*?<\/script>/gi)

// Charset first, within the sniffing window, since Vite's <head> does not survive.
const out = ['<meta charset="utf-8">', title, styles, body.trim(), headScripts]
  .filter(Boolean)
  .join('\n')

if (!/<script/i.test(out)) throw new Error('packed output has no script — bundle was dropped')
if (!/id="root"/.test(out)) throw new Error('packed output has no mount point')

// The bundle legitimately contains non-ASCII (·, emoji). The HTML encoding sniffer
// only scans the first 1024 bytes, so the charset declaration must land inside that
// window or those characters render as mojibake.
const metaAt = Buffer.from(out, 'utf8').indexOf('<meta charset="utf-8">')
if (metaAt < 0 || metaAt > 1024) {
  throw new Error(`charset meta missing or beyond the 1024-byte sniffing window (at ${metaAt})`)
}

for (const tag of ['<!doctype', '<html', '<head', '<body']) {
  if (out.toLowerCase().includes(tag)) throw new Error(`packed output still contains ${tag}`)
}
if (/(src|href)=["']\.?\//i.test(out)) throw new Error('packed output references an external file')

writeFileSync(resolve(root, 'dist/prototype.html'), out)
// dist/index.html is kept: it is the same bundle as a *complete* document, which is
// what GitHub Pages needs to serve. prototype.html is a fragment and would render in
// quirks mode if served directly.
console.log(`packed dist/prototype.html — ${(out.length / 1024).toFixed(1)} kB`)

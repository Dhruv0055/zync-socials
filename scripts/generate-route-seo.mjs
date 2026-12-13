import { readFile, writeFile, mkdir } from 'node:fs/promises'
const { origin, pages } = JSON.parse(await readFile(new URL('../src/data/seo.json', import.meta.url), 'utf8'))
const dist = new URL('../dist/', import.meta.url)
const template = await readFile(new URL('index.html', dist), 'utf8')
const escape = value => value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const paths = Object.keys(pages)
for (const [path, page] of Object.entries(pages)) {
  const canonical = origin + path
  let html = template.replace(/<title>[^<]*<\/title>/, '<title>' + escape(page.title) + '</title>')
  html = html.replace(/(<meta\s+name="description"\s+content=")[^"]*(")/, (_, a, b) => a + escape(page.description) + b)
  html = html.replace(/(<meta\s+property="og:title"\s+content=")[^"]*(")/, (_, a, b) => a + escape(page.title) + b)
  html = html.replace(/(<meta\s+property="og:description"\s+content=")[^"]*(")/, (_, a, b) => a + escape(page.description) + b)
  html = html.replace('</head>', '  <link rel="canonical" href="' + canonical + '" />\n    <meta property="og:url" content="' + canonical + '" />\n  </head>')
  if (path === '/') await writeFile(new URL('index.html', dist), html)
  else {
    const dest = new URL('route-pages' + path + '.html', dist)
    await mkdir(new URL('.', dest), { recursive: true })
    await writeFile(dest, html)
  }
}
await writeFile(new URL('sitemap.xml', dist), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + paths.map(path => '  <url><loc>' + origin + path + '</loc></url>').join('\n') + '\n</urlset>\n')
await writeFile(new URL('robots.txt', dist), 'User-agent: *\nAllow: /\n\nSitemap: ' + origin + '/sitemap.xml\n')
console.log('Generated SEO metadata for ' + paths.length + ' public routes')

// Give static hosts a real entry point for direct /about visits and refreshes.
// Read metadata from the same centralized content used by the React page.
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import ts from 'typescript'
const source = await readFile('src/content.ts', 'utf8')
const { outputText } = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 } })
const { siteContent } = await import(`data:text/javascript;base64,${Buffer.from(outputText).toString('base64')}`)
const escape = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;')
await mkdir('dist/about', { recursive: true })
let html = await readFile('dist/index.html', 'utf8')
html = html.replace(/<title>[^<]*<\/title>/, `<title>${escape(siteContent.about.en.title)}</title>`)
html = html.replace(/(<meta\s+name="description"\s+content=")[^"]*("\s*\/?>)/, `$1${escape(siteContent.about.en.description)}$2`)
await writeFile('dist/about/index.html', html)

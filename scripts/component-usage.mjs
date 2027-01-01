#!/usr/bin/env node
// Build a static component-usage inventory from TypeScript/TSX imports and JSX usage.
// Run with `--write` to update docs/component-usage.md, or `--json` for machine-readable output.
import { createRequire } from 'node:module'
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const require = createRequire(new URL('../cms/package.json', import.meta.url))
const ts = require('typescript')
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const SRC = path.join(ROOT, 'cms/src')
const APP = path.join(SRC, 'app')
const SHARED_ROOT = path.join(SRC, 'components/site')
const REPORT = path.join(ROOT, 'docs/component-usage.md')

const args = new Set(process.argv.slice(2))
const toPosix = (value) => value.split(path.sep).join('/')
const rel = (value) => toPosix(path.relative(ROOT, value))
const srcRel = (value) => toPosix(path.relative(SRC, value))
const hasExport = (node) =>
  (node.modifiers ?? []).some((modifier) => modifier.kind === ts.SyntaxKind.ExportKeyword)
const isPascal = (name) => /^[A-Z][A-Za-z0-9]*$/.test(name)

function walk(dir) {
  if (!existsSync(dir)) return []
  return readdirSync(dir).flatMap((name) => {
    const file = path.join(dir, name)
    if (statSync(file).isDirectory()) return walk(file)
    return /\.(?:ts|tsx)$/.test(name) && !name.endsWith('.d.ts') ? [file] : []
  })
}

function resolveModule(fromFile, specifier) {
  let base
  if (specifier.startsWith('@/')) base = path.join(SRC, specifier.slice(2))
  else if (specifier.startsWith('.')) base = path.resolve(path.dirname(fromFile), specifier)
  else return null
  for (const candidate of [
    base,
    `${base}.ts`,
    `${base}.tsx`,
    `${base}.js`,
    `${base}.jsx`,
    path.join(base, 'index.ts'),
    path.join(base, 'index.tsx'),
  ]) {
    if (existsSync(candidate) && statSync(candidate).isFile()) return candidate
  }
  return null
}

function collectBindings(sourceFile) {
  const imports = new Map()
  const exports = new Map()
  const reexports = new Map()
  const starReexports = []
  const statements = sourceFile.statements
  for (const statement of statements) {
    if (ts.isImportDeclaration(statement) && ts.isStringLiteral(statement.moduleSpecifier)) {
      const target = resolveModule(sourceFile.fileName, statement.moduleSpecifier.text)
      if (!target || !statement.importClause) continue
      const clause = statement.importClause
      if (clause.name) imports.set(clause.name.text, { local: clause.name.text, imported: 'default', target })
      if (clause.namedBindings && ts.isNamedImports(clause.namedBindings)) {
        for (const element of clause.namedBindings.elements) {
          const imported = element.propertyName?.text ?? element.name.text
          imports.set(element.name.text, { local: element.name.text, imported, target })
        }
      }
    }
    if (ts.isExportDeclaration(statement)) {
      if (statement.moduleSpecifier && ts.isStringLiteral(statement.moduleSpecifier)) {
        const target = resolveModule(sourceFile.fileName, statement.moduleSpecifier.text)
        if (!target) continue
        if (!statement.exportClause) {
          starReexports.push(target)
        } else if (ts.isNamedExports(statement.exportClause)) {
          for (const element of statement.exportClause.elements) {
            const imported = element.propertyName?.text ?? element.name.text
            reexports.set(element.name.text, { imported, target })
          }
        }
      } else if (statement.exportClause && ts.isNamedExports(statement.exportClause)) {
        for (const element of statement.exportClause.elements) {
          exports.set(element.name.text, {
            kind: 'alias',
            name: element.name.text,
            local: element.propertyName?.text ?? element.name.text,
            node: statement,
          })
        }
      }
      continue
    }
    if (hasExport(statement)) {
      if (ts.isFunctionDeclaration(statement) && statement.name && isPascal(statement.name.text)) {
        const name = statement.name.text
        exports.set(name, { kind: 'function', name, local: name, node: statement })
      } else if (ts.isVariableStatement(statement)) {
        for (const declaration of statement.declarationList.declarations) {
          if (!ts.isIdentifier(declaration.name) || !isPascal(declaration.name.text)) continue
          const init = declaration.initializer
          const isComponentValue =
            !!init &&
            (ts.isArrowFunction(init) ||
              ts.isFunctionExpression(init) ||
              ts.isCallExpression(init) ||
              ts.isParenthesizedExpression(init))
          if (isComponentValue) {
            const name = declaration.name.text
            exports.set(name, { kind: 'const', name, local: name, node: declaration })
          }
        }
      }
    }
  }
  return { imports, exports, reexports, starReexports }
}

function collectUsedIdentifiers(node, callback) {
  function visit(current, parent) {
    if (ts.isIdentifier(current)) {
      const skipAsProperty =
        (ts.isPropertyAccessExpression(parent) && parent.name === current) ||
        (ts.isPropertyAssignment(parent) && parent.name === current) ||
        (ts.isMethodDeclaration(parent) && parent.name === current) ||
        (ts.isPropertyDeclaration(parent) && parent.name === current)
      if (!skipAsProperty) callback(current.text)
    }
    ts.forEachChild(current, (child) => visit(child, current))
  }
  visit(node, undefined)
}

const files = new Map(
  walk(SRC).map((file) => {
    const text = readFileSync(file, 'utf8')
    const kind = file.endsWith('.tsx') ? ts.ScriptKind.TSX : ts.ScriptKind.TS
    const source = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true, kind)
    return [file, { file, source, ...collectBindings(source) }]
  }),
)

const componentFiles = [...files.keys()].filter(
  (file) =>
    file.startsWith(`${SHARED_ROOT}${path.sep}`) ||
    /(?:^|\/)_components\/[^/]+\.tsx$/.test(toPosix(file)),
)
const components = new Map()
const resolveExport = (file, name, seen = new Set()) => {
  const key = `${file}:${name}`
  if (seen.has(key)) return null
  seen.add(key)
  const info = files.get(file)
  if (!info) return null
  const entry = info.exports.get(name)
  if (entry) {
    if (entry.kind === 'alias') {
      const target = info.imports.get(entry.local)
      if (target) return resolveExport(target.target, target.imported, seen)
      return resolveExport(file, entry.local, seen)
    }
    return { file, name, entry }
  }
  const reexport = info.reexports.get(name)
  if (reexport) return resolveExport(reexport.target, reexport.imported, seen)
  for (const target of info.starReexports) {
    const found = resolveExport(target, name, seen)
    if (found) return found
  }
  return null
}

for (const file of componentFiles) {
  const info = files.get(file)
  for (const [name, entry] of info.exports) {
    if (entry.kind === 'alias') continue
    const resolved = resolveExport(file, name)
    if (!resolved) continue
    const shared = file.startsWith(`${SHARED_ROOT}${path.sep}`)
    const id = `${srcRel(file)}#${name}`
    components.set(id, {
      id,
      name,
      file,
      shared,
      node: entry.node,
      usedBindings: new Set(),
      edges: new Set(),
    })
  }
  // Resolve re-exported/aliased names to an existing component id.
  for (const name of info.reexports.keys()) {
    const resolved = resolveExport(file, name)
    if (!resolved) continue
    const targetId = `${srcRel(resolved.file)}#${resolved.name}`
    const target = components.get(targetId)
    if (target && file.startsWith(`${SHARED_ROOT}${path.sep}`)) {
      components.set(`${srcRel(file)}#${name}`, {
        ...target,
        id: `${srcRel(file)}#${name}`,
        name,
        file,
        shared: true,
        node: target.node,
        usedBindings: new Set(),
        edges: new Set(),
      })
    }
  }
}

function bindingComponent(file, localName) {
  const info = files.get(file)
  const binding = info?.imports.get(localName)
  if (!binding) return null
  const resolved = resolveExport(binding.target, binding.imported)
  if (!resolved) return null
  return components.get(`${srcRel(resolved.file)}#${resolved.name}`) ?? null
}

function fileLocalComponent(file, localName) {
  const info = files.get(file)
  const entry = info?.exports.get(localName)
  if (!entry) return null
  return components.get(`${srcRel(file)}#${localName}`) ?? null
}

for (const component of components.values()) {
  if (!component.node) continue
  collectUsedIdentifiers(component.node, (identifier) => {
    if (component.usedBindings.has(identifier)) return
    const direct = bindingComponent(component.file, identifier) ?? fileLocalComponent(component.file, identifier)
    if (!direct || direct.id === component.id) return
    component.usedBindings.add(identifier)
    component.edges.add(direct.id)
  })
}

const pageFilePattern = /^page(?:\.[a-z0-9-]+)?\.tsx$/

function pageRoute(file) {
  const relative = toPosix(path.relative(APP, file))
  const sitePrefix = '(site)/[lang]/'
  const pageSuffix = /(?:^|\/)page(?:\.[a-z0-9-]+)?\.tsx$/
  if (relative.startsWith(sitePrefix) && pageSuffix.test(relative)) {
    const inner = relative.slice(sitePrefix.length).replace(pageSuffix, '')
    return inner ? `/${inner}` : '/'
  }
  const frontendPrefix = '(frontend)/'
  if (relative.startsWith(frontendPrefix) && pageSuffix.test(relative)) {
    const inner = relative.slice(frontendPrefix.length).replace(pageSuffix, '')
    return inner ? `/${inner}` : '/'
  }
  return null
}

const pages = [...files.keys()]
  .filter((file) => pageFilePattern.test(path.basename(file)))
  .map((file) => ({ file, route: pageRoute(file) }))
  .filter((page) => page.route)

function pageUsage(page) {
  const info = files.get(page.file)
  const direct = new Map()
  const queue = []
  function add(target, via) {
    if (!target) return
    if (target.shared) direct.set(target.id, via)
    const existing = direct.get(target.id)
    if (!existing || via.length < existing.length) direct.set(target.id, via)
    queue.push({ id: target.id, via })
  }
  function visit(node, parent) {
    if (ts.isImportDeclaration(node)) return
    if (ts.isIdentifier(node)) {
      const skip =
        (ts.isPropertyAccessExpression(parent) && parent.name === node) ||
        (ts.isPropertyAssignment(parent) && parent.name === node) ||
        (ts.isMethodDeclaration(parent) && parent.name === node) ||
        (ts.isPropertyDeclaration(parent) && parent.name === node)
      if (!skip) {
        const local = fileLocalComponent(page.file, node.text)
        const imported = bindingComponent(page.file, node.text)
        if (local) add(local, [])
        else if (imported) add(imported, [])
      }
    }
    ts.forEachChild(node, (child) => visit(child, node))
  }
  visit(info.source, undefined)
  const reached = new Map()
  const visited = new Set()
  while (queue.length) {
    const current = queue.shift()
    if (visited.has(current.id)) continue
    visited.add(current.id)
    const component = components.get(current.id)
    if (!component) continue
    if (component.shared) {
      const existing = reached.get(component.id)
      if (!existing || current.via.length < existing.length) reached.set(component.id, current.via)
    }
    for (const targetId of component.edges) {
      const target = components.get(targetId)
      if (!target) continue
      queue.push({ id: targetId, via: [...current.via, component.name] })
    }
  }
  const directShared = new Set()
  for (const [id, via] of reached) if (via.length === 0) directShared.add(id)
  void direct
  return { reached, directShared }
}

const usage = new Map()
for (const page of pages) {
  const result = pageUsage(page)
  page.usage = result
  for (const [id, via] of result.reached) {
    if (!usage.has(id)) usage.set(id, { direct: [], indirect: [] })
    if (via.length === 0) usage.get(id).direct.push(page.route)
    else usage.get(id).indirect.push({ route: page.route, via: via.join(' → ') })
  }
}
for (const entry of usage.values()) {
  entry.direct = [...new Set(entry.direct)].sort()
  entry.indirect.sort((a, b) => a.route.localeCompare(b.route) || a.via.localeCompare(b.via))
}

const shared = [...components.values()]
  .filter((component) => component.shared)
  .sort((a, b) => a.name.localeCompare(b.name) || a.id.localeCompare(b.id))
const local = [...components.values()]
  .filter((component) => !component.shared)
  .sort((a, b) => a.file.localeCompare(b.file) || a.name.localeCompare(b.name))

function markdown() {
  const lines = []
  lines.push('# Component Usage Inventory', '')
  lines.push('Generated from static TypeScript imports and JSX usage by `node scripts/component-usage.mjs --write`. Do not edit this file by hand.', '')
  lines.push('Scope: shared components are exported React components in `cms/src/components/site/`. Page-local components are files under route `_components/`. Usage includes direct imports and transitive usage through local components; conditional branches are included because this is static analysis.', '')
  const sharedWithPages = shared.filter((component) => usage.has(component.id)).length
  lines.push('## Summary', '')
  lines.push(`- Pages scanned: ${pages.length}`)
  lines.push(`- Shared components: ${shared.length}`)
  lines.push(`- Shared components with page usage: ${sharedWithPages}`)
  lines.push(`- Shared components without page usage: ${shared.length - sharedWithPages}`)
  lines.push(`- Page-local components: ${local.length}`, '')
  lines.push('## Shared Components', '')
  lines.push('| Component | File | Direct pages | Indirect pages | Total |')
  lines.push('| --- | --- | ---: | ---: | ---: |')
  for (const component of shared) {
    const entry = usage.get(component.id) ?? { direct: [], indirect: [] }
    lines.push(`| ${component.name} | \`${srcRel(component.file)}\` | ${entry.direct.length} | ${entry.indirect.length} | ${new Set([...entry.direct, ...entry.indirect.map((item) => item.route)]).size} |`)
  }
  lines.push('', '### Component Details', '')
  for (const component of shared) {
    const entry = usage.get(component.id) ?? { direct: [], indirect: [] }
    lines.push(`#### ${component.name}`, '')
    lines.push(`- File: \`${srcRel(component.file)}\``)
    lines.push(`- Direct pages: ${entry.direct.length ? entry.direct.map((route) => `\`${route}\``).join(', ') : 'none'}`)
    lines.push(`- Indirect pages: ${entry.indirect.length ? entry.indirect.map((item) => `\`${item.route}\` via ${item.via}`).join('; ') : 'none'}`, '')
  }
  lines.push('## Page Matrix', '')
  const activePages = pages
    .filter((page) => page.usage?.reached.size)
    .sort((a, b) => a.route.localeCompare(b.route))
  lines.push('| Page | Direct shared components | Indirect shared components |')
  lines.push('| --- | --- | --- |')
  for (const page of activePages) {
    const direct = [...page.usage.directShared]
      .map((id) => components.get(id)?.name)
      .filter(Boolean)
      .sort()
    const indirect = [...page.usage.reached.entries()]
      .filter(([id]) => !page.usage.directShared.has(id))
      .map(([id, via]) => `${components.get(id)?.name}${via.length ? ` (via ${via.join(' → ')})` : ''}`)
      .filter((value) => !value.startsWith('undefined'))
      .sort()
    lines.push(`| \`${page.route}\` | ${direct.length ? direct.join(', ') : '—'} | ${indirect.length ? indirect.join('; ') : '—'} |`)
  }
  lines.push('', '## Page-local Components', '')
  if (!local.length) lines.push('None.', '')
  else {
    lines.push('| Component | File | Shared dependencies |')
    lines.push('| --- | --- | --- |')
    for (const component of local) {
      const deps = [...component.edges]
        .map((id) => components.get(id))
        .filter((target) => target?.shared)
        .map((target) => target.name)
      lines.push(`| ${component.name} | \`${srcRel(component.file)}\` | ${deps.length ? [...new Set(deps)].sort().join(', ') : '—'} |`)
    }
    lines.push('')
  }
  return `${lines.join('\n')}\n`
}

const output = {
  scope: { pages: pages.length, shared: shared.length, local: local.length },
  shared: shared.map((component) => ({
    id: component.id,
    name: component.name,
    file: srcRel(component.file),
    direct: usage.get(component.id)?.direct ?? [],
    indirect: usage.get(component.id)?.indirect ?? [],
  })),
  pages: pages
    .filter((page) => page.usage?.reached.size)
    .map((page) => ({ route: page.route, file: srcRel(page.file), direct: [...page.usage.directShared].map((id) => components.get(id)?.name).filter(Boolean), indirect: [...page.usage.reached.entries()].filter(([id]) => !page.usage.directShared.has(id)).map(([id, via]) => ({ component: components.get(id)?.name, via })).filter((item) => item.component) })),
  local: local.map((component) => ({ name: component.name, file: srcRel(component.file), sharedDependencies: [...component.edges].map((id) => components.get(id)).filter((target) => target?.shared).map((target) => target.name) })),
}

if (args.has('--json')) console.log(JSON.stringify(output, null, 2))
else if (args.has('--write')) {
  mkdirSync(path.dirname(REPORT), { recursive: true })
  writeFileSync(REPORT, markdown())
  console.log(`Wrote ${rel(REPORT)} (${pages.length} pages, ${shared.length} shared components)`)
} else process.stdout.write(markdown())

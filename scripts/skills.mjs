#!/usr/bin/env node
// Validate .agents/skills.json and install recommended skills on demand.
import { execFileSync } from 'node:child_process'
import {
  cpSync,
  existsSync,
  mkdtempSync,
  readFileSync,
  rmSync,
} from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

export const MANIFEST_PATH = '.agents/skills.json'
export const SKILLS_DIR = '.agents/skills'
const ID_PATTERN = /^[a-z0-9][a-z0-9-]*$/
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

function fail(message) {
  throw new Error(message)
}

function isInside(parent, child) {
  const rel = path.relative(parent, child)
  return rel !== '' && !rel.startsWith('..') && !path.isAbsolute(rel)
}

function assertSkillDir(dir, id) {
  const file = path.join(dir, 'SKILL.md')
  if (!existsSync(file)) fail(`Skill "${id}" is missing SKILL.md at ${file}`)
  const text = readFileSync(file, 'utf8')
  const frontmatter = text.match(/^---\r?\n([\s\S]*?)\r?\n---/)
  const name = frontmatter?.[1].match(/^name:\s*['"]?([^'"\r\n]+?)['"]?\s*$/m)?.[1]
  if (name && name !== id) {
    fail(`Skill "${id}" has mismatched frontmatter name "${name}" in ${file}`)
  }
}

function validateSource(source, id, root) {
  if (!source || typeof source !== 'object') fail(`Skill "${id}" is missing source`)
  if (source.type === 'local') {
    if (typeof source.path !== 'string' || !source.path.trim()) {
      fail(`Skill "${id}" local source is missing path`)
    }
    const dir = path.resolve(root, source.path)
    if (!isInside(root, dir)) fail(`Skill "${id}" local source is outside the repository`)
    assertSkillDir(dir, id)
    return
  }
  if (source.type === 'git') {
    if (typeof source.url !== 'string' || !source.url.trim()) {
      fail(`Skill "${id}" git source is missing url`)
    }
    if (source.ref !== undefined && (typeof source.ref !== 'string' || !source.ref.trim())) {
      fail(`Skill "${id}" git source has an invalid ref`)
    }
    if (source.path !== undefined) {
      if (typeof source.path !== 'string' || !source.path.trim()) {
        fail(`Skill "${id}" git source has an invalid path`)
      }
      const normalized = path.posix.normalize(source.path)
      if (normalized.startsWith('..') || path.posix.isAbsolute(normalized)) {
        fail(`Skill "${id}" git source path must stay inside the cloned repository`)
      }
    }
    return
  }
  fail(`Skill "${id}" has unsupported source type "${source.type}"`)
}

export function validateManifest(manifest, root = ROOT) {
  if (!manifest || typeof manifest !== 'object') fail('Skills manifest must be a JSON object')
  if (manifest.schemaVersion !== 1) fail('Skills manifest schemaVersion must be 1')
  if (!Array.isArray(manifest.recommended) || manifest.recommended.length === 0) {
    fail('Skills manifest must declare at least one recommended skill')
  }
  const ids = new Set()
  for (const skill of manifest.recommended) {
    if (!skill || typeof skill !== 'object') fail('Each recommended skill must be an object')
    if (typeof skill.id !== 'string' || !ID_PATTERN.test(skill.id)) {
      fail(`Invalid skill id "${skill.id}"`)
    }
    if (ids.has(skill.id)) fail(`Duplicate skill id "${skill.id}"`)
    ids.add(skill.id)
    if (typeof skill.description !== 'string' || !skill.description.trim()) {
      fail(`Skill "${skill.id}" is missing a description`)
    }
    validateSource(skill.source, skill.id, root)
  }
  if (manifest.profiles !== undefined) {
    if (!manifest.profiles || typeof manifest.profiles !== 'object' || Array.isArray(manifest.profiles)) {
      fail('Skills manifest profiles must be an object')
    }
    for (const [name, profile] of Object.entries(manifest.profiles)) {
      if (!ID_PATTERN.test(name)) fail(`Invalid profile name "${name}"`)
      if (!profile || typeof profile !== 'object') fail(`Profile "${name}" must be an object`)
      if (typeof profile.description !== 'string' || !profile.description.trim()) {
        fail(`Profile "${name}" is missing a description`)
      }
      if (!Array.isArray(profile.skills) || profile.skills.length === 0) {
        fail(`Profile "${name}" must list at least one skill`)
      }
      for (const id of profile.skills) {
        if (!ids.has(id)) fail(`Profile "${name}" references unknown skill "${id}"`)
      }
    }
  }
  return manifest
}

export function loadManifest(root = ROOT) {
  const file = path.join(root, MANIFEST_PATH)
  if (!existsSync(file)) fail(`Missing skills manifest at ${file}`)
  let manifest
  try {
    manifest = JSON.parse(readFileSync(file, 'utf8'))
  } catch (error) {
    fail(`Invalid JSON in ${file}: ${error.message}`)
  }
  return validateManifest(manifest, root)
}

export function resolveSelection(manifest, selector) {
  const ids = manifest.recommended.map((skill) => skill.id)
  if (ids.includes(selector)) return [selector]
  if (selector === 'all') return ids
  if (manifest.profiles?.[selector]) return manifest.profiles[selector].skills
  fail(`Unknown skill or profile "${selector}"`)
}

export function skillStatus(skill, { root = ROOT, skillsDir = path.join(root, SKILLS_DIR) } = {}) {
  const dest = path.resolve(skillsDir, skill.id)
  if (!existsSync(path.join(dest, 'SKILL.md'))) return 'not installed'
  if (
    skill.source.type === 'local' &&
    path.resolve(root, skill.source.path) === dest
  ) {
    return 'installed (bundled)'
  }
  return 'installed'
}

export function installSkill(
  skill,
  { root = ROOT, skillsDir = path.join(root, SKILLS_DIR), force = false } = {},
) {
  const dest = path.resolve(skillsDir, skill.id)
  let staging = null
  try {
    let src
    let bundled = false
    if (skill.source.type === 'local') {
      src = path.resolve(root, skill.source.path)
      if (!isInside(root, src)) fail(`Skill "${skill.id}" local source is outside the repository`)
      assertSkillDir(src, skill.id)
      bundled = src === dest
    } else if (skill.source.type === 'git') {
      staging = mkdtempSync(path.join(tmpdir(), 'websoft9-skill-'))
      const repo = path.join(staging, 'repo')
      const args = ['clone', '--depth', '1']
      if (skill.source.ref) args.push('--branch', skill.source.ref)
      args.push(skill.source.url, repo)
      try {
        execFileSync('git', args, { stdio: 'pipe' })
      } catch (error) {
        fail(`Failed to clone ${skill.source.url}: ${error.stderr?.toString().trim() || error.message}`)
      }
      src = skill.source.path ? path.join(repo, skill.source.path) : repo
      if (!isInside(staging, src)) fail(`Skill "${skill.id}" git source path escapes the repository`)
      assertSkillDir(src, skill.id)
    } else {
      fail(`Skill "${skill.id}" has unsupported source type "${skill.source.type}"`)
    }

    if (bundled) return { status: 'bundled', dest }
    if (existsSync(dest)) {
      if (!force) {
        if (existsSync(path.join(dest, 'SKILL.md'))) {
          return { status: 'already-installed', dest }
        }
        fail(`Destination ${dest} exists without SKILL.md; use --force to replace it`)
      }
      rmSync(dest, { recursive: true, force: true })
    }
    cpSync(src, dest, { recursive: true })
    assertSkillDir(dest, skill.id)
    return { status: 'installed', dest }
  } finally {
    if (staging) rmSync(staging, { recursive: true, force: true })
  }
}

function list(manifest, root) {
  const skillsDir = path.join(root, SKILLS_DIR)
  console.log(`Recommended skills (${MANIFEST_PATH}):`)
  for (const skill of manifest.recommended) {
    const profiles = Object.entries(manifest.profiles ?? {})
      .filter(([, profile]) => profile.skills.includes(skill.id))
      .map(([name]) => name)
    const suffix = profiles.length ? `  [profiles: ${profiles.join(', ')}]` : ''
    console.log(
      `  ${skill.id.padEnd(20)} ${skillStatus(skill, { root, skillsDir }).padEnd(22)} ${skill.description}${suffix}`,
    )
  }
  const profileEntries = Object.entries(manifest.profiles ?? {})
  if (profileEntries.length) {
    console.log('')
    console.log('Profiles:')
    for (const [name, profile] of profileEntries) {
      console.log(`  ${name.padEnd(20)} ${profile.description} -> ${profile.skills.join(', ')}`)
    }
  }
  console.log('')
  console.log('Install on demand: make skills-install NAME=<skill|profile|all>')
}

function usage() {
  console.error('Usage: node scripts/skills.mjs list')
  console.error('       node scripts/skills.mjs install <skill|profile|all> [--force]')
  process.exitCode = 1
}

function main(args) {
  const [command, ...rest] = args
  if (command === 'list') {
    const root = ROOT
    list(loadManifest(root), root)
    return
  }
  if (command === 'install') {
    const force = rest.includes('--force')
    const names = rest.filter((arg) => arg !== '--force')
    if (names.length === 0) {
      usage()
      return
    }
    const root = ROOT
    const manifest = loadManifest(root)
    const skillsById = new Map(manifest.recommended.map((skill) => [skill.id, skill]))
    const skillsDir = path.join(root, SKILLS_DIR)
    for (const name of names) {
      let ids
      try {
        ids = resolveSelection(manifest, name)
      } catch (error) {
        console.error(error.message)
        console.error(`Available skills: ${[...skillsById.keys()].join(', ')}`)
        const profiles = Object.keys(manifest.profiles ?? {})
        if (profiles.length) console.error(`Available profiles: ${profiles.join(', ')}, all`)
        process.exitCode = 1
        continue
      }
      for (const id of ids) {
        try {
          const result = installSkill(skillsById.get(id), { root, skillsDir, force })
          const label =
            result.status === 'installed'
              ? 'installed'
              : result.status === 'already-installed'
                ? 'already installed'
                : 'available (bundled)'
          console.log(`${id}: ${label} (${path.relative(root, result.dest)})`)
        } catch (error) {
          console.error(`${id}: ${error.message}`)
          process.exitCode = 1
        }
      }
    }
    return
  }
  usage()
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    main(process.argv.slice(2))
  } catch (error) {
    console.error(error.message)
    process.exitCode = 1
  }
}

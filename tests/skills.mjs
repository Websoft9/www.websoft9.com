import assert from 'node:assert/strict'
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import {
  installSkill,
  loadManifest,
  resolveSelection,
  skillStatus,
  validateManifest,
} from '../scripts/skills.mjs'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const manifest = loadManifest(root)
assert(manifest.recommended.some((skill) => skill.id === 'content-modeling'))
assert(manifest.recommended.some((skill) => skill.id === 'websoft9-page'))
assert(resolveSelection(manifest, 'frontend').includes('websoft9-page'))
assert.deepEqual(resolveSelection(manifest, 'cms'), ['content-modeling'])
assert.deepEqual(resolveSelection(manifest, 'all'), manifest.recommended.map((skill) => skill.id))
assert.throws(() => resolveSelection(manifest, 'missing'), /Unknown skill or profile/)

const tmp = mkdtempSync(path.join(tmpdir(), 'websoft9-skills-test-'))
try {
  const catalogSkill = path.join(tmp, 'catalog', 'demo')
  mkdirSync(catalogSkill, { recursive: true })
  writeFileSync(
    path.join(catalogSkill, 'SKILL.md'),
    '---\nname: demo\ndescription: Demo skill\n---\n\n# Demo\n',
  )
  const testManifest = {
    schemaVersion: 1,
    recommended: [
      {
        id: 'demo',
        description: 'Demo skill',
        source: { type: 'local', path: 'catalog/demo' },
      },
    ],
    profiles: {
      demo: { description: 'Demo profile', skills: ['demo'] },
    },
  }
  validateManifest(testManifest, tmp)
  assert.throws(
    () =>
      validateManifest(
        { ...testManifest, profiles: { bad: { description: 'Bad', skills: ['missing'] } } },
        tmp,
      ),
    /unknown skill/,
  )
  assert.throws(
    () =>
      validateManifest(
        {
          schemaVersion: 1,
          recommended: [
            {
              id: 'other',
              description: 'Mismatched name',
              source: { type: 'local', path: 'catalog/demo' },
            },
          ],
        },
        tmp,
      ),
    /mismatched frontmatter name/,
  )

  const options = { root: tmp, skillsDir: path.join(tmp, '.agents', 'skills') }
  const skill = testManifest.recommended[0]
  assert.equal(skillStatus(skill, options), 'not installed')
  const installed = installSkill(skill, options)
  assert.equal(installed.status, 'installed')
  assert(existsSync(path.join(options.skillsDir, 'demo', 'SKILL.md')))
  assert.equal(skillStatus(skill, options), 'installed')
  assert.equal(installSkill(skill, options).status, 'already-installed')
  writeFileSync(path.join(catalogSkill, 'SKILL.md'), 'changed')
  installSkill(skill, { ...options, force: true })
  assert.equal(
    readFileSync(path.join(options.skillsDir, 'demo', 'SKILL.md'), 'utf8'),
    'changed',
  )

  const bundledDir = path.join(options.skillsDir, 'bundled')
  mkdirSync(bundledDir, { recursive: true })
  writeFileSync(path.join(bundledDir, 'SKILL.md'), '---\nname: bundled\n---\n')
  const bundledSkill = {
    id: 'bundled',
    description: 'Bundled skill',
    source: { type: 'local', path: '.agents/skills/bundled' },
  }
  validateManifest({ schemaVersion: 1, recommended: [bundledSkill] }, tmp)
  assert.equal(skillStatus(bundledSkill, options), 'installed (bundled)')
  assert.equal(installSkill(bundledSkill, options).status, 'bundled')
} finally {
  rmSync(tmp, { recursive: true, force: true })
}

console.log('skill manifest checks passed')

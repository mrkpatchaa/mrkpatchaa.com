import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { test } from 'node:test'

import { addTrailingSlashPages } from '../add-trailing-slash-pages.mjs'

const write = (root, file, body) => {
  fs.mkdirSync(path.dirname(path.join(root, file)), { recursive: true })
  fs.writeFileSync(path.join(root, file), body)
}

test('every exported page also answers at its trailing-slash URL', () => {
  const out = fs.mkdtempSync(path.join(os.tmpdir(), 'slash-'))
  write(out, 'index.html', 'home')
  write(out, '404.html', 'missing')
  write(out, 'projects.html', 'projects')
  write(out, 'projects/__next.projects.txt', 'segment')
  write(out, 'read/hello.html', 'hello')
  write(out, '_next/static/x.html', 'asset')

  addTrailingSlashPages(out)

  assert.equal(fs.readFileSync(path.join(out, 'projects/index.html'), 'utf8'), 'projects')
  assert.equal(fs.readFileSync(path.join(out, 'read/hello/index.html'), 'utf8'), 'hello')
  assert.equal(fs.readFileSync(path.join(out, 'projects.html'), 'utf8'), 'projects')
  assert.ok(!fs.existsSync(path.join(out, 'index/index.html')))
  assert.ok(!fs.existsSync(path.join(out, '404/index.html')))
  assert.ok(!fs.existsSync(path.join(out, '_next/static/x/index.html')))
})

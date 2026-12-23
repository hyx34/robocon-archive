import test from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import {
  copyFileSync, existsSync, mkdirSync, mkdtempSync,
  readdirSync, readFileSync, rmSync, writeFileSync,
} from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const item = {
  id: 'demo-1', title: '虚构样例', school: '样例大学', team: '', year: 2026,
  track: '主赛', type: '机械', robot: 'R1', tags: ['升降'], aliases: [],
  url: 'https://example.org/projects/1', summary: '测试构建，不作为正式收录。',
  links: [{ label: '其他资料', url: 'https://example.org/other' }],
}

function fixture(t) {
  const base = mkdtempSync(join(tmpdir(), 'rc-catalog-'))
  t.after(() => rmSync(base, { recursive: true, force: true }))
  for (const path of ['data', 'scripts', 'assets']) mkdirSync(join(base, path))
  copyFileSync(new URL('./build.mjs', import.meta.url), join(base, 'scripts/build.mjs'))
  const write = (path, content) => writeFileSync(join(base, path), content)
  for (const f of ['index.html', 'app.js', 'styles.css', 'theme.css', 'theme.js']) write(f, 'test')
  const run = () => spawnSync(process.execPath, ['scripts/build.mjs'], { cwd: base, encoding: 'utf8' })
  return { base, write, run }
}

test('分册按文件名合并，只输出站点文件，重复构建会移除旧资料', t => {
  const { base, write, run } = fixture(t)
  const next = { ...item, id: 'demo-2', url: 'https://example.org/projects/2', year: null }
  write('data/b.json', JSON.stringify([next]))
  write('data/a.json', '\uFEFF' + JSON.stringify([item]))
  write('assets/icon.svg', '<svg/>')
  write('assets/notes.md', '不公开')
  write('.env', '不公开')
  const result = run()
  assert.equal(result.status, 0, result.stderr)
  const output = join(base, 'dist')
  const rows = () => JSON.parse(readFileSync(join(output, 'catalog.json'), 'utf8'))
  assert.deepEqual(rows(), [item, next])
  assert.deepEqual(readdirSync(output).sort(), ['app.js', 'assets', 'catalog.json', 'index.html', 'styles.css', 'theme.css', 'theme.js'])
  assert.deepEqual(readdirSync(join(output, 'assets')), ['icon.svg'])
  write('data/a.json', '[]')
  assert.equal(run().status, 0)
  assert.deepEqual(rows(), [next])
})

test('错误数据被拒绝，已通过的结果保持完整', t => {
  const { base, write, run } = fixture(t)
  write('data/a.json', JSON.stringify([item]))
  assert.equal(run().status, 0)
  const second = { ...item, id: 'demo-2', url: 'https://example.org/projects/2' }
  for (const invalid of [
    { id: item.id }, { url: item.url + '/' }, { type: '其他' }, { year: '2026' },
    { url: 'http://example.org' }, { url: 'https://localhost' }, { url: 'https://user:secret@example.org' },
    { summary: 'C:\\Private\\notes.md' }, { links: [{ label: '链接', url: 'javascript:void(0)' }] },
    { aliases: ['学校', '学校'] }, { notes: '未公开的备注' },
  ]) {
    write('data/b.json', JSON.stringify([{ ...second, ...invalid }]))
    const result = run()
    assert.equal(result.status, 1)
    assert.match(result.stderr, /b\.json 第 1 条/)
  }
  write('data/b.json', '[}')
  assert.equal(run().status, 1)
  assert.deepEqual(JSON.parse(readFileSync(join(base, 'dist/catalog.json'), 'utf8')), [item])
  assert.equal(existsSync(join(base, 'dist/data')), false)
})

test('已有非构建文件时停止', t => {
  const { base, write, run } = fixture(t)
  write('data/a.json', JSON.stringify([item]))
  mkdirSync(join(base, 'dist'))
  write('dist/keep.txt', '原有资料')
  assert.equal(run().status, 1)
  assert.equal(readFileSync(join(base, 'dist/keep.txt'), 'utf8'), '原有资料')
})

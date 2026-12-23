import {
  copyFileSync, existsSync, lstatSync, mkdirSync, mkdtempSync,
  readdirSync, readFileSync, renameSync, rmSync, writeFileSync,
} from 'node:fs'
import { isIP } from 'node:net'
import { dirname, extname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const pages = ['index.html', 'app.js', 'styles.css', 'theme.css', 'theme.js']
const assets = new Set(['.svg', '.png', '.jpg', '.jpeg', '.webp', '.avif', '.ico', '.gif',
  '.woff2', '.woff', '.ttf', '.otf', '.css', '.mjs', '.js', '.json'])
const fields = ['id', 'title', 'school', 'team', 'year', 'track', 'type', 'robot',
  'tags', 'summary', 'url', 'links', 'aliases']

function check(ok, where, message) {
  if (!ok) throw new Error(where + ' · ' + message)
}

function object(value, keys, where) {
  check(value && typeof value === 'object' && !Array.isArray(value), where, '需要对象')
  for (const k of keys) check(Object.hasOwn(value, k), where, '缺少字段 ' + k)
  for (const k of Object.keys(value)) check(keys.includes(k), where, '未知字段 ' + k)
}

function text(value, where, optional = false) {
  check(typeof value === 'string' && (optional || value.trim()), where, '需要字符串')
  check(!/[\x00-\x1f\x7f\ufffd]/.test(value), where, '含控制字符或编码错误')
  check(!/(?:\bfile:|(?<![a-z])[a-z]:[\\/]|\\\\|\/(?:Users|home|mnt|private|tmp)\/)/i.test(value),
    where, '请移除本地路径')
}

function urlKey(value, where) {
  text(value, where)
  check(/^https:\/\/[^\s\\]+$/i.test(value) && URL.canParse(value), where, '请使用完整 HTTPS 链接')
  const u = new URL(value)
  check(!u.username && !u.password && !u.port && u.hostname.includes('.') &&
    !isIP(u.hostname) && !u.hostname.startsWith('[') &&
    !/\.(?:localhost|local|internal|lan)\.?$/i.test(u.hostname), where, '只接受公开域名，不可含账号、口令或端口')
  const path = u.pathname.replace(/\/+$/, '')
  if (u.hostname === 'github.com' && /^\/[^/]+\/[^/]+$/.test(path)) {
    return u.origin + path.toLowerCase().replace(/\.git$/, '')
  }
  return u.origin + path + u.search + u.hash
}

function unique(map, key, where) {
  check(!map.has(key), where, '与 ' + map.get(key) + ' 重复')
  map.set(key, where)
}

function validate(row, where, ids, urls) {
  object(row, fields, where)
  for (const k of ['id', 'title', 'school', 'summary', 'robot', 'team']) {
    text(row[k], where + '.' + k, k === 'robot' || k === 'team')
  }
  check(/^[a-z0-9][a-z0-9._-]{0,99}$/i.test(row.id), where, 'id 格式错误')
  check(row.year === null || (Number.isInteger(row.year) && row.year >= 1900 && row.year <= 2099),
    where, 'year 必须为四位整数或 null')
  check(['主赛', '专项', '国际', '通用'].includes(row.track), where, 'track 赛道无效')
  check(['机械', '电控', '算法', '硬件', '综合', '文档'].includes(row.type), where, 'type 类型无效')
  for (const k of ['tags', 'aliases']) {
    check(Array.isArray(row[k]), where, k + ' 必须为字符串数组')
    const seen = new Map()
    row[k].forEach((item, index) => {
      const loc = where + '.' + k + '[' + index + ']'
      text(item, loc)
      unique(seen, item.trim(), loc)
    })
  }
  unique(ids, row.id.toLowerCase(), where + '.id')
  unique(urls, urlKey(row.url, where + '.url'), where + '.url')
  check(Array.isArray(row.links), where, 'links 必须为数组')
  row.links.forEach((link, index) => {
    const loc = where + '.links[' + index + ']'
    object(link, ['label', 'url'], loc)
    text(link.label, loc + '.label')
    urlKey(link.url, loc + '.url')
  })
}

function input(name, directory = false) {
  const path = join(root, name)
  const stat = lstatSync(path)
  check(directory ? stat.isDirectory() : stat.isFile(), name, '不接受符号链接或错误文件类型')
  return path
}

function catalog() {
  const files = readdirSync(input('data', true)).filter(f => !f.startsWith('.') && f.endsWith('.json')).sort()
  const ids = new Map(), urls = new Map(), records = []
  for (const file of files) {
    const name = 'data/' + file
    const raw = readFileSync(input(name), 'utf8').replace(/^\uFEFF/, '')
    let rows
    try { rows = JSON.parse(raw) }
    catch (error) { throw new Error(name + ' JSON 格式错误，' + error.message) }
    check(Array.isArray(rows), name, '顶层必须为数组')
    rows.forEach((row, index) => {
      validate(row, name + ' 第 ' + (index + 1) + ' 条', ids, urls)
      records.push(row)
    })
  }
  check(records.length, 'data/', '未找到可发布的资料')
  return records
}

function copyAssets(name, stage) {
  const from = input(name, true)
  mkdirSync(join(stage, name))
  for (const f of readdirSync(from, { withFileTypes: true })) {
    if (f.name.startsWith('.')) continue
    const file = join(name, f.name)
    if (f.isDirectory()) copyAssets(file, stage)
    else if (assets.has(extname(f.name).toLowerCase())) copyFileSync(input(file), join(stage, file))
  }
}

function build() {
  const rows = catalog()
  const out = join(root, 'dist')
  const stage = mkdtempSync(join(root, '.rc-build-'))
  try {
    for (const name of pages) copyFileSync(input(name), join(stage, name))
    if (existsSync(join(root, 'assets'))) copyAssets('assets', stage)
    writeFileSync(join(stage, 'catalog.json'), JSON.stringify(rows) + '\n')
    // 先完成所有检查与文件生成，再替换本项目的构建产物。
    if (existsSync(out)) {
      const previous = readdirSync(input('dist', true))
      const generated = [...pages, 'catalog.json', 'assets']
      check(!previous.length || (previous.includes('catalog.json') && previous.every(f => generated.includes(f))),
        'dist/', '含未知文件，为保护已有内容已停止')
      rmSync(out, { recursive: true })
    }
    renameSync(stage, out)
  } finally {
    rmSync(stage, { recursive: true, force: true })
  }
  console.log('构建完成，共 ' + rows.length + ' 条资料，输出到 dist/')
}

try { build() }
catch (error) {
  console.error('构建未通过，' + error.message)
  process.exitCode = 1
}

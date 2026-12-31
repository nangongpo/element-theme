import assert from 'assert'
import { execFileSync } from 'child_process'
import fs from 'fs'
import os from 'os'
import path from 'path'
import { fileURLToPath } from 'url'

const manifest = new URL('../package.json', import.meta.url)
const { bin } = JSON.parse(fs.readFileSync(manifest, 'utf8'))
const cwd = fs.mkdtempSync(path.join(os.tmpdir(), 'element-theme-'))

try {
  const vars = path.join(cwd, 'node_modules/element-theme-chalk/src/common/var.scss')
  const content = '$--color-primary: #123456 !default;\n'
  fs.mkdirSync(path.dirname(vars), { recursive: true })
  fs.writeFileSync(vars, content)

  for (const [command, args, output] of [
    ['element-theme', ['--init'], 'element-variables.scss'],
    ['et', ['-i', 'custom variables.scss'], 'custom variables.scss']
  ]) {
    const entry = fileURLToPath(new URL(bin[command], manifest))
    execFileSync(process.execPath, [entry, ...args], { cwd, stdio: 'inherit' })
    assert.strictEqual(fs.readFileSync(path.join(cwd, output), 'utf8'), content)
  }
} finally {
  const remove = fs.rmSync || fs.rmdirSync // fs.rmSync was added in Node 14.14
  remove(cwd, { recursive: true })
}

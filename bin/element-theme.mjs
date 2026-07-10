#!/usr/bin/env node

import { createRequire } from 'module'
import { Command } from 'commander'
import main from '../index.js'
import vars from '../lib/gen-vars.js'

const require = createRequire(import.meta.url)
const program = new Command()
const config = {}

console.log()
process.on('exit', function () {
  console.log()
})

program
  .name('element-theme')
  .version(require('../package.json').version)
  .option('-i --init [filePath]', 'init variables file')
  .option('-w --watch', 'watch variable changes then build')
  .option('-o --out [outPath]', 'output path', function (out) { config.out = out })
  .option('-m --minimize', 'compressed file', function (minimize) { config.minimize = minimize !== false })
  .option('-b --browsers <items>', 'set browsers', function (browsers) { config.overrideBrowserslist = browsers })
  .option('-c --config [filePath]', 'variables file', function (c) { config.config = c })
  .option('-t --theme [themeName]', 'theme package name', function (theme) { config.theme = theme })
  .option('-d --debug', 'set debug', function (debug) { config.debug = debug !== false })
  .parse(process.argv)

vars.check(config)

if (program.opts().init) {
  main.init(program.opts().init, config)
} else {
  program.opts().watch ? main.watch(config) : main.run(config)
}

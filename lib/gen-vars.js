import path from 'path'
import fs from 'fs'
import ora from 'ora'
import { resolveConfig } from './config.js'

function rewriteFontDisplayDefault (varsPath) {
  const varsContent = fs.readFileSync(varsPath, 'utf-8')
  const nextVarsContent = varsContent.replace(/\$--font-display:\s*'auto'\s*!default;/, "$--font-display: 'swap' !default;")

  if (nextVarsContent !== varsContent) {
    fs.writeFileSync(varsPath, nextVarsContent, 'utf-8')
  }
}

export default {
  check: function (opts = {}) {
    const config = resolveConfig(opts)
    const varsPath = path.resolve(config.themePath, './src/common/var.scss')

    if (!fs.existsSync(varsPath)) {
      ora('please install `' + config.themeName + '`').fail()
      process.exit(1)
    }
  },
  init: function (_file, opts = {}) {
    const config = resolveConfig(opts)
    const varsPath = path.resolve(config.themePath, './src/common/var.scss')
    const spinner = ora('Generator variables file').start()
  
    const filePath = path.resolve(process.cwd(), _file ? _file : config.config)
    if (fs.existsSync(filePath)) {
      spinner.text = 'Variables file already exists.'
      spinner.fail()
    } else {
      rewriteFontDisplayDefault(varsPath)
      fs.writeFileSync(filePath, fs.readFileSync(varsPath), 'utf-8')
      spinner.succeed()
    }
  }
}

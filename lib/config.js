import path from 'path'
import { createRequire } from 'module'

const require = createRequire(import.meta.url)
let pkg = {}

try {
  pkg = require(path.resolve(process.cwd(), 'package.json'))
} catch (err) {}

const defaults = {
  out: './theme',
  config: './element-variables.scss',
  theme: 'element-theme-chalk',
  minimize: false,
  debug: false
}

const pkgConfig = pkg['element-theme'] || {}

export function resolveConfig (opts = {}) {
  const config = Object.assign({}, defaults, pkgConfig, opts)
  const themeName = config.theme
  const themePath = config.themePath
    ? path.resolve(process.cwd(), config.themePath)
    : path.resolve(process.cwd(), './node_modules/' + themeName)

  return {
    themePath,
    out: config.out,
    config: config.config,
    minimize: config.minimize,
    browsers: config.browsers || config.overrideBrowserslist,
    components: config.components,
    themeName,
    theme: themeName,
    debug: config.debug,
    message: config.message
  }
}

export default resolveConfig()

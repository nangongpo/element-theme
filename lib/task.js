import path from 'path'
import fs from 'fs'
import gulp from 'gulp'
import ora from 'ora'
import * as dartSass from 'sass'
import gulpSass from 'gulp-sass'
import autoprefixer from 'gulp-autoprefixer'
import cleanCSS from 'gulp-clean-css'
import { resolveConfig } from './config.js'
import { createRequire } from 'module'

const sass = gulpSass(dartSass)
const require = createRequire(import.meta.url)
const wawoff2 = require('wawoff2')

const iconFontFace = `@font-face {
  font-family: 'element-icons';
  src: url('fonts/element-icons.woff2') format('woff2'),
    url('fonts/element-icons.woff') format('woff'),
    url('fonts/element-icons.ttf') format('truetype'); /* chrome, firefox, opera, Safari, Android, iOS 4.2+*/
  font-weight: normal;
  font-display: $--font-display;
  font-style: normal;
}`

function rewriteIconFontFace (themePath) {
  const iconPath = path.resolve(themePath, './src/icon.scss')
  const iconContent = fs.readFileSync(iconPath, 'utf-8')
  const nextIconContent = iconContent.replace(/@font-face\s*\{[\s\S]*?\n\}/, iconFontFace)

  if (nextIconContent !== iconContent) {
    fs.writeFileSync(iconPath, nextIconContent, 'utf-8')
  }
}

async function createWoff2Font (options) {
  const fontDir = path.resolve(options.out, './fonts')
  const ttfPath = path.resolve(fontDir, './element-icons.ttf')
  const woff2Path = path.resolve(fontDir, './element-icons.woff2')

  const buffer = await wawoff2.compress(fs.readFileSync(ttfPath))
  fs.writeFileSync(woff2Path, buffer)
}

export default {
  fonts: function (opts) {
    const options = resolveConfig(opts)
    const spin = ora(opts.message).start()

    return new Promise((resolve, reject) => {
      gulp.src(path.resolve(options.themePath, './src/fonts/**'), { encoding: false })
        .pipe(gulp.dest(path.resolve(options.out, './fonts')))
        .on('error', function (err) {
          spin.fail()
          reject(err)
        })
        .on('end', async function () {
          try {
            await createWoff2Font(options)
            spin.succeed()
            resolve()
          } catch (err) {
            spin.fail()
            reject(err)
          }
        })
    })
  },
  build: function (opts) {
    const options = resolveConfig(opts)
    const spin = ora(options.message).start()
    let components
    let cssFiles = '*'
  
    if (options.components) {
      components = options.components.concat(['base'])
      cssFiles = '{' + components.join(',') + '}'
    }
    const varsPath = path.resolve(options.themePath, './src/common/var.scss')
    fs.writeFileSync(varsPath, fs.readFileSync(path.resolve(process.cwd(), options.config)), 'utf-8')
    rewriteIconFontFace(options.themePath)
  
    let stream = gulp.src([options.config, path.resolve(options.themePath, `./src/${cssFiles}.scss`)])
      .pipe(sass.sync({ 
        logger: !options.debug ? { warn: function(message, options) {} } : undefined
      }).on('error', sass.logError))
      .pipe(autoprefixer({
        overrideBrowserslist: options.browsers,
        cascade: false
      }))

    if (options.minimize) {
      stream = stream.pipe(cleanCSS({ debug: false }))
    }

    stream = stream
      .pipe(gulp.dest(options.out))
      .on('end', function () {
        spin.succeed()
      })
  
    return stream
  }
}

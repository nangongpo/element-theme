# notice
 - node<12 npm install element-theme
 - node=12.x npm install element-themex
 - node>=14 npm install element-theme-replace
 - 本项目使用Dart Sass, https://www.npmjs.com/package/sass
 - element-theme-chalk/src/common/var.scss 中 $--breakpoints-spec 语法错误, 导致生成的变量文件element-variables.scss 也有此问题，请自行修改为
    ```
    $--breakpoints-spec: (
      'xs-only': (max-width: $--sm - 1),
      'sm-and-up': (min-width: $--sm),
      'sm-only': (min-width: #{$--sm}) and (max-width: #{$--md - 1}),
      'sm-and-down': (max-width: $--md - 1),
      'md-and-up': (min-width: $--md),
      'md-only': (min-width: #{$--md}) and (max-width: #{$--lg - 1}),
      'md-and-down': (max-width: $--lg - 1),
      'lg-and-up': (min-width: $--lg),
      'lg-only': (min-width: #{$--lg}) and (max-width: #{$--xl - 1}),
      'lg-and-down': (max-width: $--xl - 1),
      'xl-only': (min-width: $--xl),
    );
    ```
  - element-theme-replace从2.0.10版本开始，提取字体时会生成element-icons.woff2, 同步更新@font-face规则

# element-theme
[![Build Status](https://travis-ci.org/ElementUI/element-theme.svg?branch=master)](https://travis-ci.org/ElementUI/element-theme)
[![npm](https://img.shields.io/npm/v/element-theme.svg)](https://www.npmjs.com/package/element-theme)

> Theme generator cli tool for Element.

![](./media/element.gif)

> The current version is compatible with element-ui@2.x.

## Installation
install local or global
```shell
npm i element-theme-replace -D
```

install `theme-chalk`
```shell
npm i element-theme-chalk -D
# or from github
npm i https://github.com/ElementUI/theme-chalk -D
```

You can also install another theme package instead of `element-theme-chalk`, as long as it keeps the same directory structure as `element-theme-chalk`, for example:
```text
your-theme-package/
└── src/
    ├── common/var.scss
    ├── fonts/
    ├── icon.scss
    └── *.scss
```

## CLI
```shell
# init variables file
et --init [file path] [--theme theme package name]

# watch then build
et --watch [--config variable file path] [--out theme path] [--theme theme package name]

# build
et [--config variable file path] [--out theme path] [--theme theme package name] [--minimize]
```

## Node API
```javascript
import et from 'element-theme-replace'

// watch mode
et.watch({
  config: 'variables/path',
  out: 'output/path',
  theme: 'element-theme-chalk'
})

// build
et.run({
  debug: false, // 关闭警告信息
  config: 'variables/path',
  out: 'output/path',
  theme: 'element-theme-chalk',
  minimize: true
})
```

## Options
### config
Variable file path, default `./element-variables.scss`.

### out
Theme output path, default `./theme`.

### theme
Theme package name, default `element-theme-chalk`.

You can pass another installed theme package to replace `element-theme-chalk`, but the package must use the same directory structure as `element-theme-chalk`. The tool reads `src/common/var.scss`, compiles `src/*.scss`, rewrites `src/icon.scss`, and copies files from `src/fonts`.

### minimize
Compressed file.

### browsers
set browsers, (array): list of queries for target browsers. Try to not use it. The best practice is to use .browserslistrc config or browserslist key in package.json to share target browsers with Babel, ESLint and Stylelint. See [Browserslist docs](https://github.com/browserslist/browserslist#queries) for available queries and default value.

### watch
watch variable file changes then build.

### components
A lists of components that you want to generate themes for.  All by default.

## Config
You can configure some options in `element-theme` by putting it in package.json:
```json
{
  "element-theme": {
    "debug": false, // 关闭警告信息
    // "browsers": ["ie > 9", "last 2 versions"], 
    "out": "./theme",
    "config": "./element-variables.scss",
    "theme": "element-theme-chalk",
    "minimize": false,
    // "components": ["button", "input"]
  }
}
```

## License
MIT

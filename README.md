# vue2-ui

## Project setup

```
npm install
```

### Compiles and hot-reloads for development

```
npm run serve
```

### Compiles and minifies for production

```
npm run build
```

### Lints and fixes files

```
npm run lint
```

### Customize configuration

See [Configuration Reference](https://cli.vuejs.org/config/).

2-1
npm i @vue/cli -g 全局安装
vue --version 检查安装是否成功

vue create vue2-ui 创建项目

? Please pick a preset: (Use arrow keys)
Default ([Vue 3] babel, eslint)

> Default ([Vue 2] babel, eslint)
> Manually select features

3-2
npm i sass-loader -D

Error: Cannot find module 'sass'
npm i node-sass -D

4-3
npm i vue-loader -D
npm i webpack-cli -D

4-4
npm i gulp@4.0.2 gulp-sass@4.1.0 gulp-minify-css@1.2.4 -D

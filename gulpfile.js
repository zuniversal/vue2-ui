// 4-4
const gulp = require('gulp');
const sass = require('gulp-sass'); // sass->css
const minifyCSS = require('gulp-minify-css');

gulp.task('sass', async function () {
	return gulp
		.src('components/css、**/*.scss') // 源文件路径
		.pipe(sass().on('error', sass.logError)) // 编译Sass
		.pipe(minifyCSS()) // 压缩CSS
		.pipe(gulp.dest('dist/css')); // 输出路径
});

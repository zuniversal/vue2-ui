// 4-3
const path = require('path');
const { VueLoaderPlugin } = require('vue-loader');

const glob = require('glob');
const list = {};
// { card: './components/lib/card/index.js' }

async function makeList(dirPath, list) {
	const files = glob.sync(`${dirPath}/**/index.js`);
	console.log(' dirPath, list  ： ', dirPath, list, files);
	for (let file of files) {
		const component = file.split(/[/.]/)[2];
		list[component] = `./${file}`;
	}
}

makeList('components/lib', list);
console.log(' list ： ', list);

module.exports = {
	entry: list,
	mode: 'development',
	output: {
		filename: '[name].umd.js',
		// 输出路径需要是绝对路径
		// [webpack-cli] Invalid configuration object. Webpack has been initialized using a configuration object that does not match the API schema.
		//  - configuration.output.path: The provided value "dist" is not an absolute path!
		// path: 'dist',
		path: path.resolve(__dirname, 'dist'),
		library: 'mui',
		libraryTarget: 'umd',
	},
	plugins: [new VueLoaderPlugin()],
	module: {
		rules: [
			{
				test: /\.vue$/,
				use: [
					{
						loader: 'vue-loader',
					},
				],
			},
		],
	},
};

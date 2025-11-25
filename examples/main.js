import Vue from 'vue';
import App from './App.vue';

import '../components/css/demo.scss';
// import Demo from '../components/lib/demo/src/main.vue';
import Demo from '../components/lib/demo/index.js';
Vue.use(Demo); // 默认调用Demo组件的install方法，最后真正执行.component方法  Demo.install -> Vue.component(Demo.name, Demo);

import '../components/css/card.scss';
import Card from '../components/lib/card/index.js';
Vue.use(Card);

Vue.config.productionTip = false;

new Vue({
	render: (h) => h(App),
}).$mount('#app');

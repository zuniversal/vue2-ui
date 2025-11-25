<template>
	<div id="app">
		<img alt="Vue logo" src="./assets/logo.png" />
		<Demo />
		<m-card />
		<m-card imgSrc="java.jpg" summary="简介哦" />
		<m-card imgSrc="java.jpg" summary="简介哦2">
			<template v-slot:footer>
				<div class="footer">
					<div class="level">中级 100人报名</div>
					<div class="price">￥299.00</div>
				</div>
			</template>
		</m-card>
		<m-card imgSrc="java.jpg" :width="370" :imgHeight="200">
			本路线旨在帮你快速掌握，提升哦
			<template v-slot:footer>
				<div class="footer-spring">
					<div class="level">中级 100人报名</div>
					<div class="level">10000收藏</div>
				</div>
			</template>
		</m-card>
	</div>
</template>

<script>
export default {
	name: 'App',
	components: {},
};
</script>

<style>
#app {
	font-family: Avenir, Helvetica, Arial, sans-serif;
	-webkit-font-smoothing: antialiased;
	-moz-osx-font-smoothing: grayscale;
	text-align: center;
	color: #2c3e50;
	margin-top: 60px;
}

.footer {
	padding: 0 8px;
	font-size: 12px;
	text-align: left;
}

.level {
	color: #9199a1;
	margin-bottom: 8px;
}

.price {
	color: #f01414;
}

.footer-spring {
	display: flex;
	justify-content: space-between;
	padding: 0 8px;
	font-size: 12px;
}
</style>

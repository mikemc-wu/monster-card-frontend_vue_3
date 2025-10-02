<script setup>
const props = defineProps({
	page: {
		type: String,
		required: true
	}
});
</script>

<template>
	<div class="loading-spinner-container">
		<svg width="100%" height="100%" :class="['spinner', props.page]">
			<circle cx="50%" cy="50%" r="45%"/>
		</svg>
		<div class="animated-background"></div>
	</div>
</template>

<style scoped lang="scss">
.loading-spinner-container {
	position: absolute;
	left: calc(50% - 4.5rem);
	top: 0;
	width: 4.5rem;
	height: 4.5rem;
	z-index: 99;

	.animated-background {
		position: absolute;
		left: 6.5px;
		top: 7px;
		width: 60px;
		height: 60px;
		border-radius: 100px;
		background-image: url("/public/loading.gif");
		background-size: cover;
		background-repeat: no-repeat;
		background-position: 57%;
	}

	.spinner {
		position: relative;
		fill: none;
		stroke-width: .4rem;
		stroke-dasharray: 210;
		stroke-dashoffset: 210;
		stroke-linecap: round;
		transform: rotateZ(-90deg);
		animation: spin-loader 1.5s linear infinite;
	}

	.home {
		stroke: #f9db5c;
	}

	.about {
		stroke: #ff744c;
	}

	.search {
		stroke: #7df02f;

	}

	.screener {
		stroke: #73f7ff;
	}
}
</style>
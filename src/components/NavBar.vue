<script setup>
import { routes } from "@/route/index.js";
import NavButton from "@/components/NavButton.vue";

const props = defineProps({
	background: {
		type: Object,
		required: true
	}
});
const navRoutes = routes.filter(({ meta }) => meta);
</script>

<template>
	<div class="nav-bar-container">
		<transition name="fade">
			<div v-if="props.background.currentGBg" :class="['nav-bar', props.background.bg1]"></div>
			<div v-else :class="['nav-bar', props.background.bg0]"></div>
		</transition>
		<nav class="nav-bar">
			<ul>
				<nav-button
					v-for="route in navRoutes"
					:key="route.meta.title"
					:path="route.path"
					:title="route.meta.title"
				></nav-button>
			</ul>
		</nav>
	</div>
</template>

<style scoped lang="scss">
.nav-bar-container {
	position: fixed;
	left: 1rem;
	top: 0;
	width: 4rem;
	height: 21.3rem;
	margin-top: calc((93vh - 20rem) / 2);
	z-index: 99;
}

.nav-bar {
	position: absolute;
	left: 0;
	top: 0;
	width: 100%;
	height: 100%;
	border-radius: 30px;

	ul {
		height: 100%;
		padding: 1rem 0;
		display: flex;
		flex-direction: column;
		justify-content: center;
	}
}

.normal, .flying {
	background-color: rgba(255, 255, 255, 0.25);
}

.electric {
	background-color: rgba(255, 224, 148, 0.5);
}

.fire {
	background-color: rgba(255, 157, 84, 0.5);
}

.water {
	background-color: rgba(143, 255, 215, 0.5);
}

.grass {
	background-color: rgba(151, 255, 149, 0.5);
}

.fairy {
	background-color: rgba(255, 167, 241, 0.5);
}

.dark {
	background-color: rgba(150, 201, 255, 0.5);
}

.ground {
	background-color: rgba(207, 179, 133, 0.5);
}

.psychic {
	background-color: rgba(227, 191, 255, 0.5);
}
</style>
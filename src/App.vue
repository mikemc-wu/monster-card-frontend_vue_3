<script setup>
import { provide, onBeforeMount } from "vue";
import commonStore from "@/composable/common-store.js";
import Background from "@/layout/Background.vue";

const {
	commonState,
	updateBackground,
	fetchHintAndCriteria
} = commonStore();
provide("commonState", commonState);
provide("updateBackground", updateBackground);

// if you would like to fetch during App.vue creation, use IIFE: (async () => await fetchHintAndCriteria(); )()
onBeforeMount(async () => {
	await fetchHintAndCriteria();
});
</script>

<template>
	<background></background>
</template>

<style lang="scss">
* {
	margin: 0;
	padding: 0;
	box-sizing: border-box;
}

html,
body {
	-webkit-font-smoothing: antialiased;
	font-family:
		-apple-system,
		BlinkMacSystemFont,
		Segoe UI,
		Roboto,
		Helvetica Neue,
		Arial,
		"Microsoft JhengHei",
		sans-serif,
		Apple Color Emoji,
		Segoe UI Emoji,
		Segoe UI Symbol,
		Noto Color Emoji;
	font-weight: 400;
	font-size: 16px;
	line-height: 1.6;
	color: black;

	#modal {
		position: absolute;
		left: 0;
		top: 0;
		width: 100%;
		height: 100%;
	}
}
</style>

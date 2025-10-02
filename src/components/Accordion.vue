<script setup lang="ts">
import { ref, computed, defineEmits } from "vue";

const props = defineProps({
	title: {
		type: String,
		required: true
	},
	selectionCount: {
		type: Number,
		default: 0
	},
	shallEmitShowModal: {
		type: Boolean,
		default: false
	}
});
const emit = defineEmits([
	"show-modal"
]);
const expanded = ref(false);
const expandCssClass = computed(() => expanded.value ? "expand" : "");

function expandCollapse() {
	if (props.shallEmitShowModal) {
		emit("show-modal");
		return;
	}

	expanded.value = !expanded.value;
}
</script>

<template>
	<div class="accordion-container">
		<button type="button" class="btn-heading" @click="expandCollapse">
			<span class="title-container">
				<span class="title">{{ props.title }}</span>
				<span class="selection-count">{{ props.selectionCount }}</span>
			</span>
			<svg class="expand-icon" viewBox="0 0 20 20">
				<path d="M1 10H19"/>
				<path :class="expandCssClass" d="M10 1V19"/>
			</svg>
		</button>
		<div :class="['contents', expandCssClass]">
			<slot></slot>
		</div>
	</div>
</template>

<style scoped lang="scss">
.accordion-container {
	.btn-heading {
		position: relative;
		display: flex;
		width: 100%;
		justify-content: space-between;
		align-items: center;
		padding-left: .3rem;
		border: none;
		border-bottom: 1px solid #4b4b4b;
		cursor: pointer;
		color: #4b4b4b;
		background-color: wheat;

		.title-container {
			position: relative;
			display: flex;
			justify-content: flex-start;

			.title {
				font-size: 1rem;
				font-weight: 600;
			}

			.selection-count {
				align-self: flex-start;
				font-size: .8rem;
				line-height: 0.9rem;
				width: 25px;
				height: 15px;
				margin: 0 0.2rem;
				background-color: rgba(128, 128, 128, 0.6);
				border-radius: 1rem;
			}
		}

		.expand-icon {
			position: relative;
			width: 25px;
			height: 25px;
			padding: 5px;
			background-color: transparent;
			border: none;
			fill: none;
			stroke: #4b4b4b;
			stroke-width: .25rem;
			stroke-linecap: round;

			> * {
				transform: scale(0.8);
				transform-origin: center;
				transition: transform .3s ease;
			}

			.expand {
				transform: rotate(90deg);
			}
		}
	}

	.contents {
		&.expand :slotted(div) {
			max-height: 2rem;
			border-bottom: 1px solid rgba(158, 158, 158, 0.8);
			opacity: 1;
		}
	}
}
</style>
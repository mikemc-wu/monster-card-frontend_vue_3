<script setup>
import { onMounted, defineEmits, useTemplateRef } from "vue";

const props = defineProps({
	title: {
		type: String,
		required: true
	},
	selectionCount: {
		type: Number,
		default: 0
	}
});
// It is a good practice to define all events for other developers and code readability
const emit = defineEmits({
	"modal-mounted": modalRef => !!modalRef,
	"clear-modal": () => true,
});
const modalRef = useTemplateRef("modal-ref");

onMounted(() => {
	emit("modal-mounted", modalRef);
});
</script>

<template>
	<dialog id="monster-criteria-selection-modal" ref="modal-ref" class="modal-container">
		<div class="header">
			<h4 class="title">{{ props.title }}</h4>
			<span class="selection-count">{{ props.selectionCount }}</span>
		</div>
		<slot name="modal-content"></slot>
		<form method="dialog" class="footer">
			<!--It is preferred to let parent handles opening and closing modal since the parent handles other related business logic, it may wants to do something before opening or closing!-->
			<button type="reset" @click="$emit('clear-modal')">Clear</button>
			<button type="submit" class="btn-done">Done</button>
		</form>
	</dialog>
</template>

<style scoped lang="scss">
.modal-container {
	position: absolute;
	top: 2rem;
	left: 5%;
	width: 90%;
	border: none;
	border-radius: 1rem;

	&::backdrop {
		background-color: rgba(0, 0, 0, 0.6);
	}

	.header {
		position: relative;
		width: 100%;
		display: flex;
		justify-content: center;
		align-items: flex-start;
		padding: .5rem;
		background-color: rgba(130, 194, 255, 0.8);

		.title {
			font-size: 1.5rem;
			font-weight: 800;
		}

		.selection-count {
			margin: 0 .5rem;
			font-size: 1.2rem;
			line-height: 1.5rem;
			width: 50px;
			height: 25px;
			text-align: center;
			vertical-align: middle;
			border-radius: 1rem;
			background-color: rgba(255, 245, 182, 1);
		}
	}

	.footer {
		position: relative;
		width: 100%;
		display: flex;
		justify-content: center;
		align-items: center;
		padding: .5rem;
		border-top: 1.5px solid rgba(130, 194, 255, .8);

		button {
			margin: 0 1.5rem;
			width: 5rem;
			height: 2rem;
			border: none;
			border-radius: .3rem;
			font-size: 1rem;
			background-color: #e3e3e3;
			cursor: pointer;
		}

		.btn-done {
			background-color: cornflowerblue;
		}
	}
}
</style>
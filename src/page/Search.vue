<script setup>
import { computed } from "vue";
import searchCardStore from "@/composable/search-card-store.js";
import SearchInput from "@/components/SearchInput.vue";
import LoadingSpinner from "@/components/LoadingSpinner.vue";
import ErrorMessage from "@/components/ErrorMessage.vue";
import EmptyMessage from "@/components/EmptyMessage.vue";
import Card from "@/components/Card.vue";

const { cardState, fetchCard } = searchCardStore();
const showCards = computed(() => !cardState.isLoading && !cardState.isError && !cardState.isEmpty);
</script>

<template>
	<div class="search-page-container">
		<search-input @search-card="(event) => fetchCard(event)"></search-input>
		<div v-show="cardState.isLoading" class="loading-spinner">
			<loading-spinner page="search"></loading-spinner>
		</div>
		<div v-show="cardState.isError" class="error-message">
			<error-message></error-message>
		</div>
		<div v-show="cardState.isEmpty" class="empty-message">
			<empty-message></empty-message>
		</div>
		<div v-show="showCards" class="card-wrapper">
			<card v-for="card in cardState.cards"
			      :key="card.image"
			      :card="card"></card>
		</div>
	</div>
</template>

<style scoped lang="scss">
.search-page-container {
	position: relative;
	width: calc(100% - 6rem);
	min-height: 93vh;
	margin-left: 6rem;
	display: flex;
	flex-direction: column;
	align-items: center;

	.loading-spinner,
	.error-message,
	.empty-message {
		position: absolute;
		margin-top: 7rem;
	}

	.card-wrapper {
		position: relative;
		width: 100%;
		margin-top: 3.5rem;
		padding-left: 4rem;
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(165px, 248px));
		grid-auto-rows: minmax(300px, 450px);
		grid-gap: 20px;
	}
}
</style>
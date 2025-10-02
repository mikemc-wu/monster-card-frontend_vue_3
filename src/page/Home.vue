<script setup>
import { onBeforeMount, computed } from "vue";
import searchCardStore from "@/composable/search-card-store.js";
import LoadingSpinner from "@/components/LoadingSpinner.vue";
import ErrorMessage from "@/components/ErrorMessage.vue";
import Card from "@/components/Card.vue";

const { cardState, fetchCard } = searchCardStore();
const monsterType = computed(() => cardState.cards.length ? cardState.cards[0].type : "normal");

onBeforeMount(async () => await fetchCard({}));
</script>

<template>
	<div class="home-page-container">
		<transition name="fade">
			<div v-show="cardState.isLoading" class="loading-spinner">
				<loading-spinner page="home"/>
			</div>
		</transition>
		<div v-show="cardState.isError" class="error-message">
			<error-message/>
		</div>
		<h1 v-show="!cardState.isLoading && !cardState.isError"
		    :class="['title', monsterType]"
		>Check out these awesome Monster cards!</h1>
		<div v-show="!cardState.isLoading && !cardState.isError" class="card-wrapper">
			<card v-for="card in cardState.cards"
			      :key="card.image"
			      :card="card"
			></card>
		</div>
	</div>
</template>

<style scoped lang="scss">
.home-page-container {
	margin-left: 6rem;

	.title {
		position: relative;
		color: white;
		font-size: 3rem;
		font-weight: bold;
		line-height: 2.5rem;
		text-align: center;
		margin: 2rem 0 4rem 0;

		&.water, &.fairy  {
			color: black;
		}
	}

	.loading-spinner,
	.error-message {
		position: absolute;
		margin-top: 7rem;
	}

	.card-wrapper {
		position: relative;
		width: 100%;
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(165px, 248px));
		grid-auto-rows: minmax(300px, 450px);
		grid-gap: 20px;
	}
}
</style>
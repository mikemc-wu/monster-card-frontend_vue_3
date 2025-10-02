<script setup>
import { ref } from "vue";

const props = defineProps({
	card: {
		type: Object,
		required: true
	}
});
const imageIsLoading = ref(true);

function finishLoadingImage() {
	imageIsLoading.value = false;
}
</script>

<template>
	<div class="card-container">
		<a target="_blank" :href="props.card.auctionUrl"></a>
		<div v-show="imageIsLoading" class="loading-overlay"></div>
		<img :src="`src/assets/cards/${props.card.image}.jpg`"
		     :alt="props.card.monster"
		     @load="finishLoadingImage"
		/>
		<div class="overlay">
			<h2>{{ props.card.monster.toUpperCase() }}</h2>
			<h4>{{ props.card.card }}</h4>
			<p>Type: {{ props.card.type.toUpperCase() }}</p>
			<p>Grade: {{ props.card.grade }}</p>
			<p>Year: {{ props.card.year }}</p>
			<p>Price: ${{ props.card.price.toFixed(2) }}</p>
		</div>
	</div>
</template>

<style scoped lang="scss">
.card-container {
	position: relative;
	min-width: 165px;
	min-height: 448px;

	& > * {
		position: absolute;
		left: 0;
		top: 0;
		width: 100%;
		height: 100%;
		border-radius: 5px;
	}

	a {
		z-index: 1;
	}

	img {
		object-fit: cover;
	}

	.loading-overlay {
		position: absolute;
		width: 100px;
		height: 100px;
		top: calc(50% - 50px);
		left: calc(50% - 50px);
		background-image: url("/public/image-loading.jpg");
		background-size: contain;
		background-repeat: no-repeat;
		animation: spin-image-loader 1s linear infinite;
	}

	.overlay {
		padding: 1rem 2rem;
		color: #ffedce;
		opacity: 0;
		background-color: rgba(0, 0, 0, 0.75);
		transition: all 0.3s linear;

		h2 {
			margin-top: 1rem;
			text-align: center;
		}

		h4 {
			text-align: center;
			margin: 1.5rem 0;
		}

		p {
			font-size: 1.2rem;
		}
	}

	&:hover .overlay {
		opacity: 1;
	}
}
</style>
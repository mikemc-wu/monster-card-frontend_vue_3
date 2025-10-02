<script setup>
import { ref, inject, computed, defineEmits } from "vue";
import Modal from "@/components/Modal.vue";
import Accordion from "@/components/Accordion.vue";

const props = defineProps({
	criteria: {
		type: Object,
		required: true
	},
	isLoading: {
		type: Boolean,
		required: true
	}
});
const emit = defineEmits({
	"update-single-criteria": value => !!value,
	"reset-criteria": () => true,
	"screen-card": () => true,
});
const commonState = inject("commonState");
const modalRef = ref();
const canScreenOrClear = computed(() => !!(props.criteria.monster.length || props.criteria.type.length || props.criteria.grade.length || props.criteria.year.length || props.criteria.price.length));

function screenCard(event) {
	event.preventDefault();
	emit('screen-card');
}
</script>

<template>
	<div class="criteria-container">
		<teleport to="body">
			<modal
				title="Select Monsters"
				:selection-count="props.criteria.monster.length"
				@modal-mounted="payload => modalRef = payload"
				@clear-modal="$emit('update-single-criteria', { monster: [] })"
			>
				<template v-slot:modal-content>
					<form class="modal-contents">
						<div v-for="(monsters, alphabet) in commonState.backendAlphabetizedMonsters"
						     :key="alphabet"
						     class="alphabet-group"
						>
							<h5 class="alphabet-title">{{ alphabet }}</h5>
							<div v-for="monster in monsters"
							     :key="monster"
							     class="selections"
							>
								<input :id="monster"
								       :name="monster"
								       :value="monster"
								       type="checkbox"
								       :checked="props.criteria.monster.includes(monster)"
								       @change="e => $emit('update-single-criteria', { monster: e.target.value })"/>
								<label :for="monster">{{ monster }}</label>
							</div>
						</div>
					</form>
				</template>
			</Modal>
		</teleport>
		<form @submit="screenCard" class="criteria-container">
			<accordion title="Monster"
			           :selection-count="props.criteria.monster.length"
			           :shall-emit-show-modal="true"
			           @show-modal="modalRef.showModal()"
			></accordion>
			<accordion title="Type" :selection-count="props.criteria.type.length">
				<div v-for="monsterType in commonState.backendMonsterTypes"
				     :key="monsterType"
				     class="selections"
				>
					<input :id="monsterType"
					       :name="monsterType"
					       :value="monsterType"
					       type="checkbox"
					       :checked="props.criteria.type.includes(monsterType)"
					       @change="e => $emit('update-single-criteria', { type: e.target.value })"/>
					<label :for="monsterType">{{ monsterType }}</label>
				</div>
			</accordion>
			<accordion title="Grade" :selection-count="props.criteria.grade.length">
				<div v-for="cardGrade in commonState.backendCardGrades"
				     :key="cardGrade"
				     class="selections"
				>
					<input :id="cardGrade"
					       :name="cardGrade"
					       :value="cardGrade"
					       type="checkbox"
					       :checked="props.criteria.grade.includes(cardGrade.toString())"
					       @change="e => $emit('update-single-criteria', { grade: e.target.value })"/>
					<label :for="cardGrade">{{ cardGrade }}</label>
				</div>
			</accordion>
			<accordion title="Year" :selection-count="props.criteria.year.length">
				<div v-for="cardYear in commonState.backendCardYears"
				     :key="cardYear"
				     class="selections"
				>
					<input :id="cardYear"
					       :name="cardYear"
					       :value="cardYear"
					       type="checkbox"
					       :checked="props.criteria.type.includes(cardYear)"
					       @change="e => $emit('update-single-criteria', { year: e.target.value })"/>
					<label :for="cardYear">{{ cardYear }}</label>
				</div>
			</accordion>
			<accordion title="Price" :selection-count="props.criteria.price.length">
				<div v-for="cardPrice in commonState.backendCardPrices"
				     :key="cardPrice"
				     class="selections"
				>
					<input :id="cardPrice"
					       :name="cardPrice"
					       :value="cardPrice"
					       type="checkbox"
					       :checked="props.criteria.type.includes(cardPrice)"
					       @change="e => $emit('update-single-criteria', { price: e.target.value })"/>
					<label :for="cardPrice">{{ cardPrice }}</label>
				</div>
			</accordion>
			<div class="btn-container">
				<button type="submit"
				        class="btn-screen"
				        :disabled="isLoading || !canScreenOrClear">Screen</button>
				<button type="reset" class="btn-clear" @click="$emit('reset-criteria')">Clear</button>
			</div>
		</form>
	</div>
</template>

<style scoped lang="scss">
.criteria-container {
	position: relative;
	width: 150px;
	flex-grow: 0;
	margin: 1rem;

	> :first-child {
		border-radius: .25rem .25rem 0 0;
	}

	> :last-child {
		border-radius: 0 0 .25rem .25rem;
	}

	.selections {
		position: relative;
		width: 100%;
		display: flex;
		justify-content: flex-start;
		align-items: center;
		max-height: 0;
		overflow: hidden;
		height: 1.5rem;
		padding: 0 0.3rem;
		background-color: rgba(255, 255, 255, 0.8);
		border-bottom: 0 solid rgba(158, 158, 158, 0.8);
		opacity: 0;
		transition: max-height 0.5s ease-out, border 0.5s ease-out, opacity .5s ease-out;

		> * {
			cursor: pointer;
		}

		&:hover {
			background-color: rgba(197, 197, 197, 0.8);
		}

		label {
			width: 100%;
			height: 100%;
			align-self: flex-start;
			line-height: 1.2rem;
			padding-left: .5rem;
			user-select: none;
			-webkit-user-select: none;
		}
	}

	.btn-container {
		background-color: wheat;
		position: relative;
		display: flex;
		justify-content: space-around;
		align-items: center;
		padding: .5rem .2rem;

		button {
			width: 60px;
			height: 30px;
			border: none;
			font-size: 1rem;
			display: flex;
			justify-content: center;
			align-items: center;
			vertical-align: middle;
			line-height: .2rem;
			border-radius: .2rem;
			cursor: pointer;
			padding: .5rem;
		}

		.btn-screen {
			background-color: #82c2ff;
		}

		.btn-clear {
			background-color: #b3b3b3;
		}
	}
}

.modal-contents {
	position: relative;
	width: 100%;
	height: 50vh;
	padding: 1rem;
	display: grid;
	grid-template-columns: repeat(auto-fit, minmax(4rem, 8rem));
	grid-gap: .5rem;
	justify-content: center;
	justify-items: center;
	align-items: start;
	overflow-y: scroll;

	.alphabet-group {
		.alphabet-title {
			text-transform: capitalize;
			text-align: center;
		}

		.selections {
			padding: 0 .2rem;

			> * {
				cursor: pointer;
			}

			&:hover {
				background-color: rgba(197, 197, 197, 0.8);
			}

			label {
				text-transform: capitalize;
				width: 100%;
				height: 100%;
				align-self: flex-start;
				line-height: 1.2rem;
				padding-left: .5rem;
				user-select: none;
				-webkit-user-select: none;
			}
		}
	}
}
</style>
<script setup>
import { inject, toRaw, ref, computed, } from "vue";
import { wrap } from "comlink";
import { debounce } from "@/utility/index.js";
import VueSelect from "vue3-select-component";

const emit = defineEmits({
	"search-card": ({ searchField, searchValue }) => {
		if (searchField && searchValue) {
			return true;
		}

		console.warn("Missing arguments for search-card custom event!");
		return false;
	}
});
const fuzzySearchWorker = new Worker(
	new URL("/src/web-worker/index.js", import.meta.url),
	{ name: 'fuzzy-search', type: 'module' }
);
const fuzzy = wrap(fuzzySearchWorker);
const commonState = inject("commonState");
const searchField = ref(commonState.backendSearchableFields[0]);
const searchValue = ref("");
const searchHints = ref([]);
const selectOptions = computed(() => commonState.backendSearchableFields.map(field => ({ label: field, value: field })));
const fuzzySearchableFields = computed(() => commonState.backendSearchableFields.slice(0, 2));
const showSearchHints = computed(() => fuzzySearchableFields.value.includes(searchField.value));

function buildSearchHints() {
	if (!showSearchHints) {
		return;
	}

	const searchItems = searchField.value === "monster" ? commonState.backendMonsters : commonState.backendMonsterTypes;

	debounce(async () => {
		searchHints.value = await fuzzy.searchItem({ searchValue: searchValue.value, searchItems: toRaw(searchItems) });
	})();
}
function changeSelect() {
	searchHints.value = [];
	searchValue.value = "";
}
function validateAndSearch(event) {
	event.preventDefault();

	if (!searchValue.value) {
		return;
	}

	if (searchField.value === "grade") {
		commonState.backendCardGrades.includes(parseInt(searchValue.value))
			? emit("search-card", { searchField: searchField.value, searchValue: searchValue.value })
			: alert(`Each monster card is grade on a scale of ${commonState.backendCardGrades.join(", ")}, please input a valid card grade`);
		return;
	}

	if (searchField === "year") {
		const yearNow = (new Date()).getFullYear();
		const parsedYear = parseInt(searchValue.value);
		parsedYear >= 1990 && parsedYear <= yearNow
			? emit("search-card", { searchField: searchField.value, searchValue: searchValue.value })
			: alert("The first monster card is first launched in the year 1990, please input a valid card year");
		return;
	}

	if (searchField === "type") {
		commonState.backendMonsterTypes.includes(searchValue.value)
			? emit("search-card", { searchField: searchField.value, searchValue: searchValue.value })
			: alert(`A monster must belong to one of these types: ${commonState.backendMonsterTypes.join(", ")}, please input a valid monster type`);
		return;
	}

	emit("search-card", { searchField: searchField.value, searchValue: searchValue.value })
}
function selectHint(event) {
	searchValue.value = event.target.textContent;
	validateAndSearch(event);
}
</script>

<template>
	<form @submit="validateAndSearch" class="liquid-glass-form">
		<div class="select-container">
			<vue-select v-model="searchField"
			            :options="selectOptions"
			            :isClearable="false"
			            @option-selected="changeSelect"
			></vue-select>
		</div>
		<div class="search-input-container">
			<label for="search-input"></label>
			<input
				id="search-input"
				type="text"
				name="search-input"
				placeholder="Search"
				v-model="searchValue"
				@input="buildSearchHints"
			/>
			<ul v-if="showSearchHints">
				<li v-for="hint in searchHints"
				    :key="hint.item"
				    @click="selectHint">{{ hint.item }}</li>
			</ul>
		</div>
		<div class="search-button-container">
			<button type="submit">
				<svg viewBox="0 0 24 24">
					<path d="M15.7955 15.8111L21 21M18 10.5C18 14.6421 14.6421 18 10.5 18C6.35786 18 3 14.6421 3 10.5C3 6.35786 6.35786 3 10.5 3C14.6421 3 18 6.35786 18 10.5Z"/>
				</svg>
			</button>
		</div>
	</form>
</template>

<style scoped lang="scss">
.liquid-glass-form {
	position: sticky;
	top: 2rem;
	width: 90%;
	max-width: 800px;
	height: 4rem;
	margin-right: 2rem;
	padding: 0.7rem;
	opacity: 0.5;
	display: flex;
	flex-direction: row;
	z-index: 9;
	transition: opacity 0.3s ease;

	&:has(.vue-select:hover, input:hover, input:focus, button:hover, button:focus) {
		opacity: 1;
	}

	& > * {
		height: 100%;
	}

	.select-container {
		flex-shrink: 0;

		:deep(.vue-select) {
			min-width: 100px;
			max-width: 120px;

			.control {
				cursor: pointer;
				height: 2.6rem;
				text-align: center;
				text-transform: capitalize;
				border: none;
				box-shadow: none;
				border-radius: 1rem 0 0 1rem;
			}
		}
	}

	.search-input-container {
		flex-grow: 1;

		input {
			color: rgba(0, 0, 0, 0.75);
			padding-left: 0.5rem;
			font-size: 1rem;
			width: 100%;
			height: 100%;
			border: none;
			outline: none;
			background-color: white;

			&:focus + ul {
				visibility: visible;
				opacity: 1;
				transition: visibility 0s ease, opacity 0.2s ease;
			}
		}

		ul {
			visibility: hidden;
			opacity: 0;
			border-radius: 0 0 0.5rem 0.5rem;
			background-color: white;
			transition: visibility 0s ease 0.2s, opacity 0.2s ease;

			li {
				color: rgba(0, 0, 0, 0.75);
				padding: 0.2rem 0.5rem;
				list-style: none;

				&:hover {
					background-color: rgba(245, 222, 179, 0.5);
				}

				&:last-child {
					border-radius: 0 0 0.5rem 0.5rem;
				}
			}
		}
	}

	.search-button-container {
		button {
			width: 3rem;
			height: 100%;
			cursor: pointer;
			border: none;
			border-radius: 0 1rem 1rem 0;
			background-color: white;

			svg {
				position: relative;
				width: 1.5rem;
				height: 1.5rem;
				stroke: rgba(0, 0, 0, 0.5);
				fill: none;
				stroke-width: .2rem;
				stroke-linecap: round;
			}
		}
	}
}
</style>
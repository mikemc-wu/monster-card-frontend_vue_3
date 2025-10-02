<script setup>
import { inject } from "vue";
import { screenerTableHeaders } from "@/constant/index.js";
import screenerCardStore from "@/composable/screener-card-store.js";
import Criteria from "@/components/Criteria.vue";
import LoadingSpinner from "@/components/LoadingSpinner.vue";
import ErrorMessage from "@/components/ErrorMessage.vue";
import EmptyMessage from "@/components/EmptyMessage.vue";
import ScreenerTable from "@/components/ScreenerTable.vue";

const {
	screenerState,
	criteriaState,
	previousCriteriaState,
	paginationState,
	updateSingleCriteria,
	resetCriteria,
	fetchScreenerCards
} = screenerCardStore();
const commonState = inject("commonState");

async function screenCard() {
	await fetchScreenerCards({
		criteria: criteriaState,
		start: 0,
		count: paginationState.itemsPerPage,
		sort: screenerState.sort,
		order: screenerState.order,
		gotoPage: 1,
		itemsPerPage: paginationState.itemsPerPage,
		copyCriteria: true
	});
}
async function sortCards(header) {
	if (!commonState.backendSortableFields.includes(header)) {
		return;
	}

	let newOrder = "1";

	if (screenerState.sort === header && screenerState.order === "1") {
		newOrder = "-1";
	}

	await fetchScreenerCards({
		criteria: previousCriteriaState,
		start: 0,
		count: paginationState.itemsPerPage,
		sort: header,
		order: newOrder,
		gotoPage: 1,
		itemsPerPage: paginationState.itemsPerPage,
		copyCriteria: false
	});
}
async function paginateCards(pageNumber) {
	const gotoPage = parseInt(pageNumber);

	await fetchScreenerCards({
		criteria: previousCriteriaState,
		start: (gotoPage - 1) * paginationState.itemsPerPage,
		count: paginationState.itemsPerPage,
		sort: screenerState.sort,
		order: screenerState.order,
		gotoPage,
		itemsPerPage: paginationState.itemsPerPage,
		copyCriteria: false
	});
}
async function changeItemsPerPage(itemCount) {
	await fetchScreenerCards({
		criteria: previousCriteriaState,
		start: 0,
		count: itemCount,
		sort: screenerState.sort,
		order: screenerState.order,
		gotoPage: 1,
		itemsPerPage: itemCount,
		copyCriteria: false
	});
}

</script>

<template>
	<div class="screener-container">
		<criteria
			:criteria="criteriaState"
			:is-loading="screenerState.isLoading"
			@update-single-criteria="payload => updateSingleCriteria(payload)"
			@reset-criteria="resetCriteria"
			@screen-card="screenCard"
		></criteria>
		<div class="status-container">
			<transition name="fade">
				<div v-show="screenerState.isLoading || screenerState.isError || screenerState.isEmpty"
				     class="status-overlay">
					<transition name="fade">
						<loading-spinner v-show="screenerState.isLoading" page="screener"/>
					</transition>
					<transition name="fade">
						<error-message v-show="screenerState.isError"/>
					</transition>
					<transition name="fade">
						<empty-message v-show="screenerState.isEmpty"/>
					</transition>
				</div>
			</transition>
			<screener-table
				:table-headers="screenerTableHeaders"
				:sortable-headers="commonState.backendSortableFields"
				:sorted-header="screenerState.sort"
				:sort-order="screenerState.order"
				:table-rows="screenerState.cards"
				:pagination-state="paginationState"
				@sort-table="header => sortCards(header)"
				@paginate-table="pageNumber => paginateCards(pageNumber)"
				@change-items-per-page="itemCount => changeItemsPerPage(itemCount)"
			></screener-table>
		</div>
	</div>
</template>

<style scoped lang="scss">
.screener-container {
	position: relative;
	width: calc(100% - 6rem);
	min-height: 93vh;
	display: flex;
	flex-direction: row;
	justify-content: space-between;
	align-items: center;
	padding-right: 2rem;

	.status-container {
		position: relative;
		width: 100%;
		height: 100%;
		margin-left: 1rem;

		.status-overlay {
			position: absolute;
			left: 0;
			top: 0;
			width: 100%;
			height: 100%;
			background-color: rgba(0, 0, 0, 0.3);
			z-index: 10;
			display: flex;
			justify-content: center;
			align-items: center;
		}
	}
}
</style>
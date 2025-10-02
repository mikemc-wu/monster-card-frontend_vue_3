<script setup>
import { computed } from "vue";
import { itemsPerPageArray } from "@/constant/index.js";

const props = defineProps({
	tableHeaders: {
		type: Array,
		required: true
	},
	sortableHeaders: {
		type: Array,
		required: true
	},
	sortedHeader: {
		type: String,
		required: true
	},
	sortOrder: {
		type: String,
		required: true,
		validator(value) {
			return ["1", "-1"].includes(value);
		}
	},
	tableRows: {
		type: Array,
		required: true
	},
	paginationState: {
		type: Object,
		required: true
	},
	itemsPerPageArray: {
		type: Array,
		default: itemsPerPageArray
	}
});
const emit = defineEmits({
	"sort-table": header => !!header,
	"paginate-table": pageNumber => !!pageNumber,
	"change-items-per-page": itemCount => itemsPerPageArray.includes(itemCount)
});
const pageSelectOptions = computed(() => {
	const pages = [];

	for (let i = 1; i <= props.paginationState.totalPages; i++) {
		pages.push(i);
	}

	return pages;
});

function sortIconCssClass(header) {
	const visibleIcon = props.sortedHeader === header ? "sort" : "";
	const sortedOrder = props.sortOrder === "1" ? "ascending" : "";
	return visibleIcon ? `${visibleIcon} ${sortedOrder}` : "";
}
function displayCellData({ header, data }) {
	if (header === "price") {
		return `$${data.toFixed(2)}`;
	}

	return data;
}
</script>

<template>
	<div class="table-container">
		<table class="screener-table">
			<thead>
			<tr>
				<th v-for="header in props.tableHeaders"
				    :key="header"
				    scope="col"
				    :class="[header, props.sortableHeaders.includes(header) ? 'sortable' : '']"
				    @click="$emit('sort-table', header)"
				>
					<span>{{ header }}</span>
					<svg v-show="props.sortableHeaders.includes(header)"
					     :class="['sort-icon', header, sortIconCssClass(header)]"
					     viewBox="0 0 24 24"
					     stroke="currentColor"
					>
						<path d="m3 16 4 4 4-4"/>
						<path d="M7 20V4"/>
						<path d="M11 4h10"/>
						<path d="M11 8h7"/>
						<path d="M11 12h4"/>
					</svg>
				</th>
			</tr>
			</thead>
			<tbody>
			<tr v-if="props.tableRows.length" v-for="row in props.tableRows" :key="row.image">
				<td v-for="header in props.tableHeaders" :key="header">
					<a v-if="header === 'card'" :href="row.auctionUrl" target="_blank">
						{{ displayCellData({ header, data: row[header] }) }}
						<img :src="`/src/assets/cards/${row.image}.jpg`" alt=""/>
					</a>
					<span v-else>{{ displayCellData({ header, data: row[header] }) }}</span>
				</td>
			</tr>
			<tr v-else></tr>
			</tbody>
			<tfoot>
			<tr>
				<td :colspan="props.tableHeaders.length">
					<button v-for="itemCount in props.itemsPerPageArray"
					        :key="itemCount"
					        :disabled="props.paginationState.itemsPerPage === itemCount"
					        @click="$emit('change-items-per-page', itemCount)"
					        class="items-per-page"
					>
						{{ itemCount }}
					</button>
					<button :disabled="props.paginationState.currentPage === 1"
					        @click="$emit('paginate-table', props.paginationState.currentPage - 1)"
					        class="previous-page"
					>
						<svg viewBox="0 0 24 24" >
							<circle cx="12" cy="12" r="10"/>
							<path d="m14 16-4-4 4-4"/>
						</svg>
					</button>
					<label for="select-page"></label>
					<select
						name="select-page"
						id="select-page"
						:value="paginationState.currentPage"
						@change="event => $emit('paginate-table', event.target.value)"
					>
						<option v-for="selectOption in pageSelectOptions"
						        :key="selectOption"
						        :value="selectOption">{{ selectOption }}</option>
					</select>
					<button :disabled="props.paginationState.currentPage === props.paginationState.totalPages"
					        @click="$emit('paginate-table', props.paginationState.currentPage + 1)"
					>
						<svg viewBox="0 0 24 24">
							<circle cx="12" cy="12" r="10"/>
							<path d="m10 8 4 4-4 4"/>
						</svg>
					</button>
				</td>
			</tr>
			</tfoot>
		</table>
	</div>
</template>

<style scoped lang="scss">
.table-container {
	position: relative;
	width: 100%;
	height: 93vh;
	overflow: auto;

	.screener-table {
		width: 100%;
		table-layout: fixed;
		border-collapse: collapse;
		background-color: rgba(255, 255, 255, 0.8);

		thead {
			tr {
				th {
					position: sticky;
					top: 0;
					left: 0;
					background-color: rgb(185, 152, 255);
					text-transform: capitalize;
					font-size: 1rem;
					text-align: center;
					border-right: .08rem solid black;
					z-index: 2;

					&:last-child {
						border-right: none;
					}

					&.sortable {
						cursor: pointer;
					}

					&.card {
						width: 10rem;
					}

					&.price, &.monster, &.type {
						width: 8rem;
					}

					&.grade, &.year {
						width: 5rem;
					}

					span {
						user-select: none;
					}

					.sort-icon {
						display: none;
						position: relative;
						width: 1rem;
						height: 1rem;
						margin: 0 .5rem .2rem .5rem;
						vertical-align: middle;
						fill: none;
						stroke: black;
						stroke-width: .15rem;
						stroke-linecap: round;

						&.sort {
							display: inline;
						}

						&.ascending {
							transform: rotate(180deg);
						}
					}
				}
			}
		}

		tbody {
			height: 80vh;

			tr {
				&:first-child td:hover img {
					top: 0;
				}

				&:last-child td:hover img {
					top: unset;
					bottom: 0;
				}

				td {
					position: relative;
					padding: .1rem;
					text-align: center;
					border: .08rem solid black;
					text-transform: capitalize;

					&:first-child {
						border-left: none;
					}

					&:last-child {
						border-right: none;
					}

					img {
						width: 0;
						height: 0;
						object-fit: contain;
						z-index: 2;
					}

					&:hover img {
						position: absolute;
						top: -100%;
						left: 100%;
						width: 200px;
						height: 300px;
					}
				}
			}
		}

		tfoot tr td {
			position: sticky;
			left: 0;
			bottom: 0;
			padding: .3rem;
			text-align: center;
			background-color: rgb(185, 152, 255);

			select {
				width: 3rem;
				height: 2rem;
				margin: 0 1rem;
				padding: .2rem;
				cursor: pointer;
			}

			button {
				width: 3rem;
				height: 2rem;
				border: none;
				vertical-align: middle;
				border-radius: .2rem;
				cursor: pointer;
				padding: .2rem;
				background-color: transparent;

				&:hover svg {
					stroke: black;
				}

				&.items-per-page {
					font-size: 1rem;
					color: black;

					&:hover {
						background-color: rgba(181, 201, 255, 0.8);

						&:disabled {
							background-color: unset;
						}
					}
				}

				&.previous-page {
					margin-left: calc(100% - 20rem);
				}

				&:disabled {
					opacity: .4;
					cursor: unset;

					&:hover svg {
						stroke: #505050;
					}
				}

				svg {
					width: 1.5rem;
					height: 1.5rem;
					fill: none;
					stroke: #505050;
					stroke-width: .15rem;
					stroke-linecap: round;
				}
			}
		}
	}
}
</style>
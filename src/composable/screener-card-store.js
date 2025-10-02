import { reactive } from "vue";
import { apiDomain, itemsPerPageArray } from "@/constant/index.js";
import { buildScreenerQueryString, buildPagination } from "@/utility/index.js";

export default function screenerCardStore() {
	const screenerState = reactive({
		isLoading: false,
		isError: false,
		isEmpty: false,
		cards: [],
		start: 0,
		count: itemsPerPageArray[0],
		sort: "monster",
		order: "1",
		total: 0
	});
	const criteriaState = reactive({
		monster: [],
		type: [],
		grade: [],
		year: [],
		price: []
	});
	const previousCriteriaState = reactive({
		monster: [],
		type: [],
		grade: [],
		year: [],
		price: []
	});
	const paginationState = reactive({
		currentPage: 1,
		totalPages: 1,
		itemsPerPage: itemsPerPageArray[0]
	});
	const updateSingleCriteria = criteria => {
		const [key, value] = Object.entries(criteria)[0];

		if (Array.isArray(value)) {
			criteriaState[key] = value;
			return;
		}

		const indexFound = criteriaState[key].findIndex(item => item === value);
		// remove if duplicated criteria is passed in, making this function dual purpose (selecting and removing criteria)
		indexFound === -1 ? criteriaState[key].push(value) : criteriaState[key].splice(indexFound, 1);
	};
	const resetCriteria = () => {
		criteriaState.monster = [];
		criteriaState.type = [];
		criteriaState.grade = [];
		criteriaState.year = [];
		criteriaState.price = [];
	};
	const getScreenerCards = async ({ criteria, start, count, sort, order }) => {
		const queryString = buildScreenerQueryString({ criteria, start, count, sort, order });
		const url = `${apiDomain}/v1/screen-card?${queryString}`;
		const response = await fetch(url);

		if (!response.ok) {
			throw new Error("Screen Card Failed!");
		}

		return response.json();
	};
	const fetchScreenerCards = async ({ criteria, start, count, sort, order, gotoPage, itemsPerPage, copyCriteria }) => {
		screenerState.isLoading = true;
		screenerState.isError = false;
		screenerState.isEmpty = false;

		try {
			const jsonResult = await getScreenerCards({ criteria, start, count, sort, order });
			const pagination = buildPagination({ gotoPage, itemsPerPage, total: jsonResult.total });

			screenerState.cards = jsonResult.data;
			screenerState.total = jsonResult.total;
			screenerState.start = start;
			screenerState.count = count;
			screenerState.sort = sort;
			screenerState.order = order;
			paginationState.currentPage = pagination.currentPage;
			paginationState.totalPages = pagination.totalPages;
			paginationState.itemsPerPage = pagination.itemsPerPage;

			if (copyCriteria) {
				previousCriteriaState.monster = criteriaState.monster;
				previousCriteriaState.type = criteriaState.type;
				previousCriteriaState.grade = criteriaState.grade;
				previousCriteriaState.year = criteriaState.year;
				previousCriteriaState.price = criteriaState.price;
			}

			if (!jsonResult.data.length) {
				screenerState.isEmpty = true;
			}
		} catch (e) {
			screenerState.isError = true;
		}

		screenerState.isLoading = false;
	};

	return {
		screenerState,
		criteriaState,
		previousCriteriaState,
		paginationState,
		updateSingleCriteria,
		resetCriteria,
		fetchScreenerCards
	}
}
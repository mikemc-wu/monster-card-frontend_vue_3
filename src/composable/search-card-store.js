import { reactive, inject } from "vue";
import { apiDomain } from "@/constant/index.js";

export default function searchCardStore() {
	const commonState = inject("commonState");
	const updateBackground = inject("updateBackground");
	const cardState = reactive({
		isLoading: false,
		isError: false,
		isEmpty: false,
		cards: [],
		total: 0
	});
	const getMonsterCard = async () => {
		const randomIndex = Math.floor(Math.random() * commonState.backendMonsters.length);
		const monster = commonState.backendMonsters[randomIndex];
		const url = `${apiDomain}/v1/search-card?monster=${encodeURIComponent(monster)}`;
		const response = await fetch(url);

		if (!response.ok) {
			throw new Error("Get Homepage Card Failed!");
		}

		return response.json();
	}
	const getSearchCard = async ({ searchField, searchValue }) => {
		const url = `${apiDomain}/v1/search-card?${searchField}=${encodeURIComponent(searchValue)}`;
		const response = await fetch(url);

		if (!response.ok) {
			throw new Error("Search Card Failed!");
		}

		return response.json();
	}
	const fetchCard = async ({ searchField, searchValue }) => {
		const getCard = searchField ? getSearchCard : getMonsterCard;
		cardState.isLoading = true;
		cardState.isError = false;
		cardState.isEmpty = false;

		try {
			const jsonResult = await getCard({ searchField, searchValue });
			const { data, total } = jsonResult;

			cardState.cards = data;
			cardState.total = total;

			if (jsonResult.data.length) {
				updateBackground(jsonResult.data[0].type);
			} else {
				cardState.isEmpty = true;
			}
		} catch (e) {
			cardState.isError = true;
		}

		cardState.isLoading = false;
	};

	return {
		cardState,
		fetchCard
	}
}
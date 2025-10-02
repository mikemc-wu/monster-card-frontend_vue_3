import { reactive } from "vue";
import {
	apiDomain,
	frontendMonsters,
	frontendMonsterTypes,
	frontendCardGrades,
	frontendCardYears,
	frontendCardPrices,
	frontendSearchableFields,
	frontendSortableFields,
} from "@/constant/index.js";
import { alphabetizeMonsters } from "@/utility/index.js";

export default function commonStore() {
	const commonState = reactive({
		background: frontendMonsterTypes[0],
		backendMonsters: frontendMonsters,
		backendMonsterTypes: frontendMonsterTypes,
		backendCardGrades: frontendCardGrades,
		backendCardYears: frontendCardYears,
		backendCardPrices: frontendCardPrices,
		backendSearchableFields: frontendSearchableFields,
		backendSortableFields: frontendSortableFields,
		backendAlphabetizedMonsters: alphabetizeMonsters(frontendMonsters),
		hintAndCriteriaInSyncWithBackend: false
	});

	const updateBackground = background => {
		commonState.background = background;
	};

	const fetchHintAndCriteria = async () => {
		try {
			const url = `${apiDomain}/v1/hint-and-criteria`;
			const response = await fetch(url);

			if (response.ok) {
				const jsonResult = await response.json();
				const {
					monsters,
					monsterTypes,
					cardGrades,
					cardYears,
					cardPrices,
					searchableFields,
					sortableFields
				} = jsonResult.data;
				commonState.backendMonsters = monsters;
				commonState.backendMonsterTypes = monsterTypes;
				commonState.backendCardGrades = cardGrades;
				commonState.backendCardYears = cardYears;
				commonState.backendCardPrices = cardPrices;
				commonState.backendSearchableFields = searchableFields;
				commonState.backendSortableFields = sortableFields;
				commonState.backendAlphabetizedMonsters = alphabetizeMonsters(monsters);
				commonState.hintAndCriteriaInSyncWithBackend = true;
			}
		} catch (e) {
			// Do nothing and fail gracefully since these data does not strictly affect site functionality!
		}
	};

	return {
		commonState,
		updateBackground,
		fetchHintAndCriteria
	};
}
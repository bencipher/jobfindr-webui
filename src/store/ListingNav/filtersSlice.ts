import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface FiltersState {
    searchQuery: string;
    commitmentType: string;
    industry: string;
    experienceLevel: string;
    sortKey: number
}

const initialState: FiltersState = {
    searchQuery: '',
    commitmentType: '',
    industry: '',
    experienceLevel: '',
    sortKey: 1,
};

const filtersSlice = createSlice({
    name: 'filters',
    initialState,
    reducers: {
        setSearchQuery(state, action: PayloadAction<string>) {
            state.searchQuery = action.payload;
        },
        setCommitmentType(state, action: PayloadAction<string>) {
            state.commitmentType = action.payload;
        },
        setIndustry(state, action: PayloadAction<string>) {
            state.industry = action.payload;
        },
        setExperienceLevel(state, action: PayloadAction<string>) {
            state.experienceLevel = action.payload;
        },
        setSortKey(state) {
            state.sortKey = state.sortKey * -1;
        },
        resetFilters(state) {
            return initialState; // Reset to initial state
        },
    },
});

// Export actions
export const {
    setSearchQuery,
    setCommitmentType,
    setIndustry,
    setExperienceLevel,
    setSortKey,
    resetFilters,
} = filtersSlice.actions;

// Export the reducer
export default filtersSlice.reducer;
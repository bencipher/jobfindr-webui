import { configureStore } from '@reduxjs/toolkit';
import navFIlterReducer from './ListingNav/filtersSlice'; // Import the filters slice

const store = configureStore({
    reducer: {
        navFilters: navFIlterReducer, // Add the filters reducer
    },
});


export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = ReturnType<typeof store.dispatch>;

export default store;

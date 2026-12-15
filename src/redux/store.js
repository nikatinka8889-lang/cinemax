import { configureStore } from "@reduxjs/toolkit";
import {moviesApi} from '../Api/moviesApi/movies'
export const store = configureStore({
    reducer: {
        [moviesApi.reducerPath]: moviesApi.reducer
    },
    middleware: (getDefaultMiddleware)=>
        getDefaultMiddleware().concat(moviesApi.middleware)
    
})
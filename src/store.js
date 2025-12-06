import {configureStore} from '@reduxjs/toolkit';
import MovieReducer from './MovieSlices'
export const store = configureStore({
    reducer:{
        movies:MovieReducer
    }
})
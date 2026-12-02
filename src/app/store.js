import { configureStore } from '@reduxjs/toolkit';
import postsReducer from '../features/posts/postsSlice';
import { loadState, saveState } from './storage';

const preloadedState = loadState();

export const store = configureStore({
    reducer: {
        posts: postsReducer,
    },
    preloadedState,
});

store.subscribe(() => {
    saveState(store.getState());
});
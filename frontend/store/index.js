import { configureStore, combineReducers } from '@reduxjs/toolkit';
import { createWrapper } from 'next-redux-wrapper';

// Import your reducers here
import userReducer from './slices/userSlice';

// Root reducer
const rootReducer = combineReducers({
  users: userReducer,
});

// Create store function
const makeStore = () => {
  const store = configureStore({
    reducer: rootReducer,
    middleware: (getDefaultMiddleware) => getDefaultMiddleware(),
    devTools: process.env.NODE_ENV !== 'production',
  });

  return store;
};

// Export the wrapper
export const wrapper = createWrapper(makeStore, {
  debug: process.env.NODE_ENV !== 'production',
});

// Export store types for TypeScript-like usage in JS
export const store = makeStore;

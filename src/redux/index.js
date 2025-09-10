import { configureStore } from '@reduxjs/toolkit';
import filterReducer from './Slice/filterSlice';
export const store = configureStore({
  reducer: {
    filter: filterReducer,
  },
});

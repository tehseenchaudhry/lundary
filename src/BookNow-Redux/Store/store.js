import { configureStore } from '@reduxjs/toolkit';
import booknowReducer from '../Features/BookingSlice';

export const store = configureStore({
  reducer: {
    booknow: booknowReducer,
  },
});
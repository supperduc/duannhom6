import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './cart';
import userReducer from './user';
import notifiReducer from './notification'; // Import notifiSlice

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    user: userReducer,
    notification: notifiReducer, // Thêm notifiReducer vào store
  },
});
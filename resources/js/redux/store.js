import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './cart';
import userReducer from './user';
import notifiReducer from './notification'; // Import notifiSlice
import compareReducer from './compare'; // Import compareSlice
import favReducer from './favourite'; // Import compareSlice

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    user: userReducer,
    notification: notifiReducer, // Thêm notifiReducer vào store
    compare: compareReducer, // Thêm compareReducer vào store
    favourite: favReducer
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware({
    serializableCheck: false,
  }),
});
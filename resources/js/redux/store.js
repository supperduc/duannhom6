import { configureStore } from '@reduxjs/toolkit'
import toggleThemeReducer from './toggleTheme'
import cartReducer from './cart'
import userReducer from './user'

export const store = configureStore({
  reducer: {
    toggleMode: toggleThemeReducer,
    cart: cartReducer,
    user: userReducer,
  },
})
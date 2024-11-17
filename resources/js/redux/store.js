import { configureStore } from '@reduxjs/toolkit'
import toggleThemeReducer from './toggleTheme'
import cartReducer from './cart'

export const store = configureStore({
  reducer: {
    toggleMode: toggleThemeReducer,
    cart: cartReducer
  },
})
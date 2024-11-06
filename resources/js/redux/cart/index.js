import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  userCart: [],
  headerCart: false
}

export const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    setCart: (state, action) => {
      state.userCart = action.payload
    },

    hideHeaderCart: (state) => {
      state.headerCart = false
    },

    showHeaderCart: (state) => {
      state.headerCart = true
    }
  },
})

// Action creators are generated for each case reducer function
export const { setCart, hideHeaderCart, showHeaderCart } = cartSlice.actions

export default cartSlice.reducer
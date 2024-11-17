import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  userCart: [],
}

export const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    setCart: (state, action) => {
      state.userCart = [...action.payload]
      if (action.payload.length > 0) {
        localStorage.setItem('cartHaveItem', action.payload.length);
      } else localStorage.removeItem('cartHaveItem')
    },
    clearCart: (state) => {
      state.userCart = [];
      localStorage.removeItem('cartHaveItem');
    },
  },
})

// Action creators are generated for each case reducer function
export const { setCart, clearCart } = cartSlice.actions

export default cartSlice.reducer
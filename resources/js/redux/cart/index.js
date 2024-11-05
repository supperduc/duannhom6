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
    }
  },
})

// Action creators are generated for each case reducer function
export const { setCart } = cartSlice.actions

export default cartSlice.reducer
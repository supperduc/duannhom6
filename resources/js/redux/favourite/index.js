import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  userFavorites: [],
}

export const favouriteSlice = createSlice({
  name: 'favourite',
  initialState,
  reducers: {
    setFavorites: (state, action) => {
      state.userFavorites = [...action.payload]
    },
    clearFavorites: (state) => {
      state.userFavorites = [];
    },
  },
})

// Action creators are generated for each case reducer function
export const { setFavorites, clearFavorites } = favouriteSlice.actions

export default favouriteSlice.reducer
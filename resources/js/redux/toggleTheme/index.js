import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  theme: localStorage.getItem('theme'),
}

export const toggleThemeSlice = createSlice({
  name: 'toggleTheme',
  initialState,
  reducers: {
    toggleMode: (state, action) => {
      state.theme = action.payload
    },
  },
})

// Action creators are generated for each case reducer function
export const { toggleMode } = toggleThemeSlice.actions

export default toggleThemeSlice.reducer
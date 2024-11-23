import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  accessToken: '',
  user: ''
}

export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    login: (state, action) => {
      state.accessToken = action.payload.accessToken; // Giả sử payload là accessToken
      state.user = action.payload.user; // Giả sử payload là accessToken
    },
    logout: (state) => {
      state.accessToken = '';
      state.user = '';
    },
  },
})

// Action creators are generated for each case reducer function
export const { login, logout } = userSlice.actions

export default userSlice.reducer
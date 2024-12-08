import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  accessToken: localStorage.getItem('accessToken') || '',
  user: JSON.parse(localStorage.getItem('user')) || ''
}

export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    login: (state, action) => {
      state.accessToken = action.payload.accessToken; // Giả sử payload là accessToken
      state.user = action.payload.user; // Giả sử payload là user
      // Lưu vào localStorage
      localStorage.setItem('accessToken', action.payload.accessToken);
      localStorage.setItem('user', JSON.stringify(action.payload.user));
    },
    logout: (state) => {
      state.accessToken = '';
      state.user = '';
      // Xóa khỏi localStorage
      localStorage.removeItem('accessToken');
      localStorage.removeItem('user');
    },
  },
})

// Action creators are generated for each case reducer function
export const { login, logout } = userSlice.actions

export default userSlice.reducer
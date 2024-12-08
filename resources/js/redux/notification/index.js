import { createSlice } from '@reduxjs/toolkit';
import { notification } from 'antd';

const initialState = {
  notification: null, // Lưu trữ một thông báo duy nhất
};

export const notifiSlice = createSlice({
  name: 'notification',
  initialState,
  reducers: {
    setNotification: (state, action) => {
      state.notification = action.payload; // Cập nhật thông báo
      const { type, message, description } = action.payload;

      // Sử dụng api để hiển thị thông báo
      notification[type]({
        message: message,
        description: description,
      });
    },
  },
});

// Action creators are generated for each case reducer function
export const { setNotification } = notifiSlice.actions;

export default notifiSlice.reducer;
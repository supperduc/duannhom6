import { createSlice } from '@reduxjs/toolkit';
import { thunk } from 'redux-thunk';

const initialState = {
  compareProducts: JSON.parse(localStorage.getItem('compareProducts')) || [],
};

export const compareSlice = createSlice({
  name: 'compare',
  initialState,
  reducers: {
    addCompareProduct: (state, action) => {
      if (state.compareProducts.length < 3) {
        if (!state.compareProducts.includes(action.payload)) {
          state.compareProducts = [...state.compareProducts, action.payload];
          localStorage.setItem('compareProducts', JSON.stringify(state.compareProducts));
        }
      }
    },
    removeCompareProduct: (state, action) => {
      state.compareProducts = state.compareProducts.filter((id) => id !== action.payload);
      localStorage.setItem('compareProducts', JSON.stringify(state.compareProducts));
    },
    clearCompareProducts: (state) => {
      state.compareProducts = [];
      localStorage.removeItem('compareProducts');
    },
  },
});

// Action creators are generated for each case reducer function
export const { addCompareProduct, removeCompareProduct, clearCompareProducts } = compareSlice.actions;

export default compareSlice.reducer;
import { setNotification } from '../notification';
import { addCompareProduct, removeCompareProduct, clearCompareProducts } from '@/js/redux/compare';

export const addCompareProductAction = (id) => {
  return (dispatch, getState) => {
    const state = getState();
    if (state.compare.compareProducts.length < 3) {
      if (!state.compare.compareProducts.includes(id)) {
        dispatch(addCompareProduct(id));
        dispatch(setNotification({
          type: 'success',
          message: 'Sản phẩm đã được thêm vào danh sách so sánh',
          description: 'Sản phẩm đã được thêm thành công',
        }));
      } else {
        dispatch(setNotification({
          type: 'error',
          message: 'Sản phẩm đã tồn tại trong danh sách so sánh',
          description: 'Vui lòng chọn sản phẩm khác',
        }));
      }
    } else {
      dispatch(setNotification({
        type: 'error',
        message: 'Đã đạt giới hạn so sánh',
        description: 'Vui lòng xóa sản phẩm khỏi danh sách so sánh',
      }));
    }
  };
};

export const removeCompareProductAction = (id) => {
  return (dispatch, _) => {
    dispatch(removeCompareProduct(id));
    dispatch(setNotification({
      type: 'success',
      message: 'Sản phẩm đã được xóa khỏi danh sách so sánh',
      description: 'Sản phẩm đã được xóa thành công',
    }));
  };
};

export const clearCompareProductsAction = () => {
  return (dispatch, _) => {
    dispatch(clearCompareProducts());
    dispatch(setNotification({
      type: 'success',
      message: 'Danh sách so sánh đã được xóa',
      description: 'Tất cả sản phẩm đã được xóa khỏi danh sách so sánh',
    }));
  };
};
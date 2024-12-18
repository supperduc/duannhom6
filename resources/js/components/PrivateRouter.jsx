import { useDispatch } from "react-redux";
import { Navigate } from "react-router-dom";
import { setNotification } from "../redux/notification";

export default function PrivateRouter(props) {
  const dispatch = useDispatch();
  const user = JSON.parse(localStorage.getItem('user'));

  if (user == null) {
    dispatch(setNotification({
      type: 'error',
      message: 'Lỗi',
      description: 'Bạn cần đăng nhập để tiếp tục'
    }))
    return <Navigate to='/' />;
  }

  if (user.role !== 'admin' && user.role !== 'employee') {
    dispatch(setNotification({
      type: 'error',
      message: 'Lỗi',
      description: 'Bạn không có quyền truy cập'
    }))
    return <Navigate to='/'></Navigate>
  }
  return props.children
}

import '@/../public/css/theme.css';
import axios from 'axios';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Outlet } from 'react-router-dom';
import "slick-carousel/slick/slick-theme.css";
import "slick-carousel/slick/slick.css";
import Footer from '../components/Client/Footer';
import Header from '../components/Client/Header';
import { setCart } from '../redux/cart';
import { setNotification } from '../redux/notification';
import { setFavorites } from '../redux/favourite';

function ClientLayout() {
  const dispatch = useDispatch();
  const user = useSelector(state => state.user.user);

  const fetchCart = async (id) => {
    let { data } = await axios.get(`/api/cart/user/${id}`);
    if (data.general_notification) {
      dispatch(setNotification({
        type: 'error', // Loại thông báo
        message: 'Lỗi giỏ hàng', // Tiêu đề thông báo
        description: data.general_notification || 'Giỏ hàng của bạn có sản phẩm đã bị vô hiệu hóa.', // Mô tả thông báo
      }));
    }
    dispatch(setCart(data.cart))
  };

  const fetchWishList = async (id) => {
    try {
      const { data } = await axios.get(`/api/favourites?user_id=${id}`)
      dispatch(setFavorites(data.data))
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    if (user) {
      fetchCart(user.id);
      fetchWishList(user.id);
    }
  }, [user])

  return (
    <div>
      <Header />
      <main id="content" className="wrapper layout-page">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default ClientLayout

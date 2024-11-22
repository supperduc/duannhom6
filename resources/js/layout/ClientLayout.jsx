import '@/../public/css/theme.css';
import axios from 'axios';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { Outlet } from 'react-router-dom';
import "slick-carousel/slick/slick-theme.css";
import "slick-carousel/slick/slick.css";
import Footer from '../components/Client/Footer';
import Header from '../components/Client/Header';
import { setCart } from '../redux/cart';
import { login } from '../redux/user';

function ClientLayout() {
  const dispatch = useDispatch()

  const fetchCart = async () => {
    let { data } = await axios.get("/api/cart/user/13");
    dispatch(setCart(data))
  };

  const checkLoginStatus = () => {
    const accessToken = localStorage.getItem('accessToken'); // Hoặc từ Redux store
    const user = JSON.parse(localStorage.getItem('user')); // Hoặc từ Redux store

    if (accessToken && user) {
      dispatch(login({
        user,
        accessToken
      })); // Dispatch login action
    }
  };

  useEffect(() => {
    checkLoginStatus();
    fetchCart();
  }, []);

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

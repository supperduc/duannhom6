import '@/../public/css/theme.css';
import axios from 'axios';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { Outlet } from 'react-router-dom';
import "slick-carousel/slick/slick-theme.css";
import "slick-carousel/slick/slick.css";
import Footer from '../components/Client/Footer';
import Header from '../components/Client/Header';
import { setCart, showHeaderCart } from '../redux/cart';

function ClientLayout() {
  const dispatch = useDispatch()

  const fetchCart = async () => {
    let { data } = await axios.get("/api/cart/user/13");
    dispatch(setCart(data))
  }

  useEffect(() => {
    dispatch(showHeaderCart())
    fetchCart()
  }, [])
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

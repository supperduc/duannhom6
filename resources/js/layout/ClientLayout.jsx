import '@/../public/css/theme.css';
import { Outlet } from 'react-router-dom';
import "slick-carousel/slick/slick-theme.css";
import "slick-carousel/slick/slick.css";
import Footer from '../components/Client/Footer';
import Header from '../components/Client/Header';

function ClientLayout() {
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

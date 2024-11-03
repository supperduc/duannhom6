import { Outlet } from 'react-router-dom'
import Footer from '../components/Client/Footer'
import Header from '../components/Client/Header'
import '@/../public/css/theme.css'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

function ClientLayout() {
  return (
    <>
      <Header />
      <main id="content" className="wrapper layout-page">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}

export default ClientLayout

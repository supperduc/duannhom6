import { Outlet } from 'react-router-dom'
import Footer from '../components/Client/Footer'
import Header from '../components/Client/Header'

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

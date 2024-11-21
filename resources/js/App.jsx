import { Route, Routes } from 'react-router-dom'
import DefaultLayout from './layout/AdminLayout'
import ClientLayout from './layout/ClientLayout'
import AddBrands from "./pages/Admin/Brand/AddBrand"
import Brands from "./pages/Admin/Brand/Brand"
import Category from './pages/Admin/Category'
import OrderList from "./pages/Admin/Order/OrderList"
import AddProduct from "./pages/Admin/Product/AddProduct"
import EditProduct from "./pages/Admin/Product/EditProduct"
import ListProduct from "./pages/Admin/Product"
import Reviews from "./pages/Admin/Reviews/Reviews"
import User from './pages/Admin/User'
import Voucher from './pages/Admin/Voucher'
import AllProduct from './pages/Client/AllProduct'
import Cart from './pages/Client/Cart'
import CheckOut from "./pages/Client/CheckOut"
import HomePage from './pages/Client/HomePage'
import ProductDetailClient from './pages/Client/ProductDetal'
import OrderDetail from './pages/Client/OrderDetail'
import OrderDetailAdmin from './pages/Admin/Order/OrderDetail'
import VerifyEmail from './components/Client/VerifyEmail'

function App() {
    return (
        <Routes>
            <Route path='/' element={<ClientLayout />}>
                <Route path='' element={<HomePage />} />
                <Route path='cart' element={<Cart />} />
                <Route path='product/:id' element={<ProductDetailClient />} />
                <Route path='allproduct' element={<AllProduct />} />
                <Route path="checkout" element={<CheckOut />} />
                <Route path="order/detail/:id" element={<OrderDetail />} />
                <Route path="verifysuccess" element={<VerifyEmail isSuccess={true} />} />
            </Route>

            <Route path="/admin" element={<DefaultLayout />}>
                {/* product */}
                <Route path="product" element={<ListProduct />} />
                <Route path="product/add" element={<AddProduct />} />
                <Route path="product/edit/:id" element={<EditProduct />} />
                {/* /product */}

                {/* Order */}
                <Route path="order" element={<OrderList />} />
                <Route path="order/detail/:id" element={<OrderDetailAdmin />} />
                {/* /Order */}

                {/* Reviews */}
                <Route path="reviews" element={<Reviews />} />
                {/* /Reviews */}

                {/* Brands */}
                <Route path="brands" element={<Brands />} />
                <Route path="brands/add" element={<AddBrands />} />
                {/* /brands */}

                {/* Cate */}
                <Route path="category" element={<Category />} />
                {/* /Cate */}

                {/* User */}
                <Route path="user" element={<User />} />
                {/* /User */}

                {/* Voucer */}
                <Route path="voucher" element={<Voucher />} />
                {/* /Voucer */}
            </Route>
        </Routes>
    );
}

export default App;

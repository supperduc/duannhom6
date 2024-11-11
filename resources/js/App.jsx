import { Route, Routes } from 'react-router-dom'
import DefaultLayout from './layout/AdminLayout'
import ClientLayout from './layout/ClientLayout'
import AddBrands from "./pages/Admin/Brand/AddBrand"
import Brands from "./pages/Admin/Brand/Brand"
import AddCate from './pages/Admin/Category/AddCate'
import EditCate from './pages/Admin/Category/EditCate'
import ListCate from './pages/Admin/Category/ListCate'
import OrderDetail from "./pages/Admin/Order/OrderDetail"
import OrderList from "./pages/Admin/Order/OrderList"
import AddProduct from "./pages/Admin/Product/AddProduct"
import EditProduct from "./pages/Admin/Product/EditProduct"
import ListProduct from "./pages/Admin/Product/ListProduct"
import ProductDetail from "./pages/Admin/Product/ProductDetail"
import Reviews from "./pages/Admin/Reviews/Reviews"
import AddUser from './pages/Admin/User/AddUser'
import EditUser from './pages/Admin/User/EditUser'
import ListUser from './pages/Admin/User/ListUser'
import UserDetail from './pages/Admin/User/UserDetail'
import AddVariant from './pages/Admin/Variant/AddVariant'
import EditVariant from './pages/Admin/Variant/EditVariant'
import AddVoucher from './pages/Admin/Voucher/AddVoucher'
import EditVoucher from './pages/Admin/Voucher/EditVoucher'
import ListVoucher from './pages/Admin/Voucher/ListVoucher'
import AllProduct from './pages/Client/AllProduct'
import Cart from './pages/Client/Cart'
import CheckOut from "./pages/Client/CheckOut"
import HomePage from './pages/Client/HomePage'
import ProductDetailClient from './pages/Client/ProductDetal'

function App() {
    return (
        <Routes>
            <Route path='/' element={<ClientLayout />}>
                <Route path='' element={<HomePage />} />
                <Route path='cart' element={<Cart />} />
                <Route path='product/:id' element={<ProductDetailClient />} />
                <Route path='allproduct' element={<AllProduct />} />
                <Route path="checkout" element={<CheckOut />} />
            </Route>

            <Route path="/admin" element={<DefaultLayout />}>
                {/* product */}
                <Route path="product" element={<ListProduct />} />
                <Route path="product/add" element={<AddProduct />} />
                <Route path="product/:id" element={<EditProduct />} />
                <Route path="product/detail/:productId" element={<ProductDetail />} />
                <Route path="product/detail/:productId/add" element={<AddVariant />} />
                <Route path="product/detail/:productId/edit/:variantId" element={<EditVariant />} />
                {/* /product */}

                {/* Order */}
                <Route path="order" element={<OrderList />} />
                <Route path="order/detail/:orderId" element={<OrderDetail />} />

                {/* /Order */}

                {/* Reviews */}
                <Route path="reviews" element={<Reviews />} />
                {/* /Reviews */}

                 {/* Brands */}
                 <Route path="brands" element={<Brands />} />
                 <Route path="brands/add" element={<AddBrands />} />
                {/* /brands */}

                {/* Cate */}
                <Route path="category" element={<ListCate />} />
                <Route path="category/add" element={<AddCate />} />
                <Route path="category/:id" element={<EditCate />} />
                {/* /Cate */}

                {/* User */}
                <Route path="user" element={<ListUser />} />
                <Route path="user/add" element={<AddUser />} />
                <Route path="user/edit/:id" element={<EditUser />} />
                <Route path="user/:id" element={<UserDetail />} />
                {/* /User */}

                {/* Voucer */}
                <Route path="voucher" element={<ListVoucher />} />
                <Route path="voucher/add" element={<AddVoucher />} />
                <Route path="voucher/:id" element={<EditVoucher />} />
                {/* /Voucer */}
            </Route>
        </Routes>
    );
}

export default App;

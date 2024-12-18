import { useEffect } from 'react'
import { Route, Routes } from 'react-router-dom'
import ProfileLayout from './components/Client/ProfileLayout'
import VerifyEmail from './components/Client/VerifyEmail'
import NotFound from './components/NotFound'
import PrivateRouter from './components/PrivateRouter'
import DefaultLayout from './layout/AdminLayout'
import ClientLayout from './layout/ClientLayout'
import Brands from "./pages/Admin/Brand/Brand"
import Category from './pages/Admin/Category'
import Dashboard from './pages/Admin/Dashboard'
import OrderList from "./pages/Admin/Order"
import ListProduct from "./pages/Admin/Product"
import AddProduct from "./pages/Admin/Product/AddProduct"
import EditProduct from "./pages/Admin/Product/EditProduct"
import Reviews from "./pages/Admin/Reviews/Reviews"
import User from './pages/Admin/User'
import Voucher from './pages/Admin/Voucher'
import AddressProfile from './pages/Client/AddressProfile'
import AllProduct from './pages/Client/AllProduct'
import Cart from './pages/Client/Cart'
import ChangePassword from './pages/Client/ChangePassword'
import CheckOut from "./pages/Client/CheckOut"
import HomePage from './pages/Client/HomePage'
import ClientProfile from './pages/Client/MyProfile'
import OrderDetail from './pages/Client/OrderDetail'
import ProductDetailClient from './pages/Client/ProductDetal'
import UserOrders from './pages/Client/UserOrders'
import WishList from './pages/Client/WishList'
import CompareProducts from './pages/Client/Compare'
import UserVoucher from './pages/Client/UserVoucher'
import { useLocation } from 'react-router-dom'
import { useSelector } from 'react-redux'
import axios from 'axios'
import { useDispatch } from 'react-redux'
import { setNotification } from './redux/notification'
import { logout } from './redux/user'

function App() {
    const dispatch = useDispatch()
    const userInfo = useSelector(state => state.user.user)
    const location = useLocation();

    useEffect(() => {
        if (userInfo) {
            (async () => {
                try {
                    const { data } = await axios.get(`/api/users/${userInfo.id}`);
                    if (data.status === 'deactive') {
                        dispatch(logout())
                        dispatch(setNotification({
                            type: 'error',
                            message: 'Lỗi',
                            description: 'Tài khoản đã bị vô hiệu hóa!'
                        }))
                    }
                } catch (error) {
                    dispatch(setNotification({
                        type: 'error',
                        message: 'Lỗi',
                        description: error?.response.data.error || error?.response.data.message || 'Có lỗi đã xảy ra với tài khoản!'
                    }))
                }
            })();
        }
    }, [location, userInfo])

    useEffect(() => {
        localStorage.setItem('theme', 'light'); // Gán theme mặc định
    }, []);

    return (
        <Routes>
            <Route path="/" element={<ClientLayout />}>
                <Route path="" element={<HomePage />} />
                <Route path="cart" element={<Cart />} />
                <Route path="product/:id" element={<ProductDetailClient />} />
                <Route path="allproduct" element={<AllProduct />} />
                <Route path="checkout" element={<CheckOut />} />
                <Route path="order/detail/:id" element={<OrderDetail />} />
                <Route path="verifysuccess" element={<VerifyEmail isSuccess={true} />} />
                <Route path='profile' element={<ProfileLayout />}>
                    <Route path="my-account" element={<ClientProfile />} />
                    <Route path="address" element={<AddressProfile />} />
                    <Route path="change-password" element={<ChangePassword />} />
                    <Route path="orders" element={<UserOrders />} />
                    <Route path="vouchers" element={<UserVoucher />} />
                </Route>
                <Route path='wishlist' element={<WishList />} />
                <Route path='compare' element={<CompareProducts />} />
            </Route>

            <Route path="/admin" element={<PrivateRouter><DefaultLayout /></PrivateRouter>}>
                <Route path="" element={<Dashboard />} />
                {/* product */}
                <Route path="product" element={<ListProduct />} />
                <Route path="product/add" element={<AddProduct />} />
                <Route path="product/edit/:id" element={<EditProduct />} />
                {/* /product */}

                {/* Order */}
                <Route path="order" element={<OrderList />} />
                {/* /Order */}

                {/* Reviews */}
                <Route path="reviews" element={<Reviews />} />
                {/* /Reviews */}

                {/* Brands */}
                <Route path="brands" element={<Brands />} />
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
            <Route path="*" element={<NotFound />} />
        </Routes>
    );
}

export default App;

import { Route, Routes } from 'react-router-dom'
import DefaultLayout from './layout/AdminLayout'
import ClientLayout from './layout/ClientLayout'
import Brands from "./pages/Admin/Brand/Brand"
import Category from './pages/Admin/Category'
import OrderList from "./pages/Admin/Order"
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
import VerifyEmail from './components/Client/VerifyEmail'
import { useDispatch } from 'react-redux'
import { useEffect } from 'react'
import { login } from './redux/user'
import { setCart } from './redux/cart'
import axios from 'axios'
import { toggleMode } from './redux/toggleTheme'
import NotFound from './components/NotFound'
import Dashboard from './pages/Admin/Dashboard'
import PrivateRouter from './components/PrivateRouter'
import ClientProfile from './pages/Client/MyProfile'
import ProfileLayout from './components/Client/ProfileLayout'

function App() {
    const dispatch = useDispatch();

    const fetchTheme = () => {
        const theme = localStorage.getItem('theme'); // Lấy theme từ localStorage
        if (theme) {
            dispatch(toggleMode(theme)); // Dispatch action với theme lấy được
        }
    };

    const fetchCart = async (id) => {
        let { data } = await axios.get(`/api/cart/user/${id}`);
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
            fetchCart(user.id)
        }
    };

    useEffect(() => {
        fetchTheme();
        checkLoginStatus();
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
                </Route>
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

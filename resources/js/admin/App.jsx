import { Route, Routes } from 'react-router-dom'
import DefaultLayout from './layout/DefaultLayout'
import AddCate from './pages/Category/AddCate'
import EditCate from './pages/Category/EditCate'
import ListCate from './pages/Category/ListCate'
import OrderDetail from "./pages/Oder/OderDetail"
import OrderList from "./pages/Oder/OderList"
import AddProduct from "./pages/Product/AddProduct"
import EditProduct from "./pages/Product/EditProduct"
import ListProduct from "./pages/Product/ListProduct"
import ProductDetail from "./pages/Product/ProductDetail"
import Reviews from "./pages/Reviews/Reviews"
import AddUser from './pages/User/AddUser'
import EditUser from './pages/User/EditUser'
import ListUser from './pages/User/ListUser'
import UserDetail from './pages/User/UserDetail'
import AddVoucher from './pages/Voucher/AddVoucher'
import EditVoucher from './pages/Voucher/EditVoucher'
import ListVoucher from './pages/Voucher/ListVoucher'

function App() {
    return (
        <Routes>
            <Route path="/admin" element={<DefaultLayout />}>
                {/* product */}
                <Route path="product" element={<ListProduct />} />
                <Route path="product/add" element={<AddProduct />} />
                <Route path="product/edit/:id" element={<EditProduct />} />
                <Route path="product/detail/:id" element={<ProductDetail />} />
                {/* /product */}

                {/* oder */}
                <Route path="order" element={<OrderList />} />
                <Route path="order-detail" element={<OrderDetail />} />

                {/* /oder */}

                {/* reviews */}
                <Route path="reviews" element={<Reviews />} />
                {/* /reviews */}

                {/* Cate */}
                <Route path="category" element={<ListCate />} />
                <Route path="category/add" element={<AddCate />} />
                <Route path="category/:id" element={<EditCate />} />
                {/* /Cate */}

                {/* User */}
                <Route path="user" element={<ListUser />} />
                <Route path="user/add" element={<AddUser />} />
                <Route path='user/edit/:id' element={<EditUser />} />
                <Route path="user/:id" element={<UserDetail />} />
                {/* /User */}

                {/* Voucer */}
                <Route path='voucher' element={<ListVoucher />} />
                <Route path='voucher/add' element={<AddVoucher />} />
                <Route path='voucher/:id' element={<EditVoucher />} />
                {/* /Voucer */}
            </Route>
        </Routes>
    );
}

export default App;

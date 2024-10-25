import { Route, Routes } from 'react-router-dom'
import DefaultLayout from './layout/DefaultLayout'
import AddCate from './pages/Category/AddCate'
import EditCate from './pages/Category/EditCate'
import ListCate from './pages/Category/ListCate'
import EditUser from './pages/User/EditUser'
import ListUser from './pages/User/ListUser'
import AddUser from './pages/User/AddUser'
import ListProduct from './pages/Product/ListProduct'
import AddProduct from './pages/Product/AddProduct'

function App() {
  return (
    <Routes>
      <Route path='/admin' element={<DefaultLayout />} >

          {/* Cate */}
        <Route path='product' element={<ListProduct />} />
        <Route path='product/add' element={<AddProduct />} />
        <Route path='category/:id' element={<EditCate />} />
        {/* /Cate */}

        {/* Cate */}
        <Route path='category' element={<ListCate />} />
        <Route path='category/add' element={<AddCate />} />
        <Route path='category/:id' element={<EditCate />} />
        {/* /Cate */}

        {/* User */}
        <Route path='user' element={<ListUser />} />
        <Route path='user/add' element={<AddUser />} />
        <Route path='user/:id' element={<EditUser />} />
        {/* /User */}
      </Route>
    </Routes>
  )
}

export default App;

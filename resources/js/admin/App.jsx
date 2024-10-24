import { Route, Routes } from 'react-router-dom'
import DefaultLayout from './layout/DefaultLayout'
import AddCate from './pages/Category/AddCate'
import EditCate from './pages/Category/EditCate'
import ListCate from './pages/Category/ListCate'

function App() {
  return (
      <Routes>
        <Route path='/admin' element={<DefaultLayout />} >
          <Route path='category' element={<ListCate />} />
          <Route path='category/add' element={<AddCate />} />
          <Route path='category/:id' element={<EditCate />} />
        </Route>
      </Routes>
  )
}

export default App

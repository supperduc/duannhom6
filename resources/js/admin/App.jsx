import React from 'react'
import { Route } from 'react-router-dom'
import { Routes } from 'react-router-dom'
import DefaultLayout from './layout/DefaultLayout'

function App() {
  return (
      <Routes>
        <Route path='/admin' element={<DefaultLayout />} >
          <Route path='categories' element={<>cate</>}/>
        </Route>
      </Routes>
  )
}

export default App

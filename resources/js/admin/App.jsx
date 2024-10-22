import React from 'react'
import { Route } from 'react-router-dom'
import { Routes } from 'react-router-dom'
import DefaultLayout from './layout/DefaultLayout'

function App() {
  return (
    <DefaultLayout>
      <Routes>
        <Route path='/' element={<>acb</>} />
      </Routes>
    </DefaultLayout>
  )
}

export default App

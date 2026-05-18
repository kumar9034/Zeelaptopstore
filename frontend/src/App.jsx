import React from 'react'
import Homepage from './component/Homepage'
import Form from './component/Form'
import SecondPage from './component/SecondPage'
import { Route, Routes } from 'react-router-dom'
import Thirdpage from './component/Thirdpage'
import About from './component/About'
import Contact from './component/Contact'
import Fourth from './component/Fourth'
import Address from './component/Address'
import Addmin from './component/Addmin'
import Search from './component/Search'

const App = () => {
  return (
    <>  
      <Routes>
        <Route path='/' element={<Homepage/>}/>
        <Route path='/Refurbished Laptops' element={<SecondPage/>}/>
        <Route path='/about us' element={<About/>}/>
        <Route path='/contact' element={<Contact/>}/>
        <Route path='/Product/:id' element={<Fourth/>}/>
        <Route path='/order' element={<Address/>}/>
        <Route path='/Admin' element={<Addmin/>}/>
        <Route path='/search' element={<Search/>}/>
      </Routes>
    </>
  )
}

export default App

import React from 'react'
import Header from './Header'
import Herosection from './Herosection'
import Footer from './footer'
import Userdetail from './Userdetail'

const Homepage = () => {
  return (
    <div className='w-full h-srceen '>
      <Header/>
      <div className=''>
      <Herosection/>
      <Userdetail/>
      <Footer/>
      </div>
    </div>
  )
}

export default Homepage

import React from 'react'
import Header from './header'
import Footer from './footer'
import Filter from './filter'
import Card from './Card'

const Thirdpage = () => {
    const brands = ["Mac Book", "HP", "DELL", "Samsung", "Asus", "Lenovo"]
  const Storage = ["1 TB", "120 GB", "256 GB", "512 GB"]
  const Processor = ["12 Core", "intel Core i3", "Intel Core i5", "Intel Core i7", "Intel Core i9", "M1 - 8 Core"]
  const RAM = ["16 GB", "32 GB", "4 GB", "64 GB", "8 GB", ]
  return (
    <div>
      <Header/>
      <div className='w-full h-auto bg-[#f6f6f6] mt-36 px-20 pb-5'>
        <div className=' w-full h-[10vh]   flex justify-between items-center'>
          <h1 className='text-md font-[600] '><span className='font-[400] '> Home /</span> Refurbished Desktop</h1>
          <h1>Showing 1–12 of 114 results</h1>
        </div>
        <div className='w-full h-[40%] bg-white flex items-center gap-5 px-20 pt-10 pb-10'>
          <div className='w-30 flex-flex-col text-center '>
            <img src="public/msi-stealth-15m-1.jpg" alt="" />
            <h1 className='-mt-5'>Refurbished Laptops</h1>
          </div>
          <div className='w-30  flex flex-col text-center'>
            <img src="public/aoc-u32u1-1.jpg" alt="" />
            <h1 className='-mt-5'>Refurbished Desktops</h1>
          </div>
        </div>
        <div className='w-full h-auto flex mt-10 gap-5'>
          <div className='w-[20%] bg-white h-auto mb-10'>
            
            <div className='w-full h-auto  flex flex-col gap-5  mt-5'>
              <Filter  brands= {brands} name={"Filter By Brand"}/>
              <Filter  brands= {Storage} name={"Storage Size"}/>
              <Filter  brands= {Processor} name={"Processor"}/>
              <Filter  brands= {RAM} name={"RAM"}/>

            </div>

          </div>
          <div className=' w-full h-auto grid grid-cols-3  gap-4'>
            <Card/>
          </div>
        </div>
      </div>
      <Footer/> 
    </div>
  )
}

export default Thirdpage

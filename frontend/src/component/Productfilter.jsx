import React, { useState } from 'react'
import Filter from './filter';
import axios from 'axios';
import { useContext } from 'react';
import { usecontext } from './UseContext';
import { useEffect } from 'react';

const Productfilter = () => {
     const [minPrice, setMinPrice] = useState(17000);
      const [maxPrice, setMaxPrice] = useState(40000);
      const  { setproduct } = useContext(usecontext)
    
    
      const brands = ["Mac Book", "HP", "DELL", "Samsung", "Asus", "Lenovo"]
      const Storage = ["1 TB", "128 GB", "256 GB", "512 GB"]
      const Processor = ["12 Core", "intel Core i3", "Intel Core i5", "Intel Core i7", "Intel Core i9", "M1 - 8 Core"]
      const Screen = ["13 inch", "14 inch", "15 inch", "15.4 inch", "15.6 inch", "16 inch"]
      const RAM = ["16 GB", "32 GB", "4 GB", "64 GB", "8 GB", ]
      const storage = ["HDD", "SSD"]
      const Touch = ['Yes']

      const handlefilter = async()=>{
          if(!minPrice && !maxPrice){
            return console.log("please! set price Range")
          }

            const res = await axios.get(`${import.meta.env.VITE_API_URL}/user/priceset`, {
              params: { minPrice, maxPrice }
            })
            console.log(res)
            setproduct(res.data)
      }
     
  return (
    <div className='w-50 bg-white h-fit '>
            <div className="w-full max-w-md mx-auto p-4">
              <h2 className="text-xl font-semibold mb-3">Price Range</h2>

              <div className="flex justify-between text-sm mb-2">
                <span>₹{minPrice}</span>
                <span>₹{maxPrice}</span>
              </div>

              <input
                type="range"
                min="15000"
                max="230000"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                className="w-full accent-green-600"
              />

              <input
                type="range"
                min="15000"
                max="230000"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                className="w-full accent-green-600 -mt-2"
              />

              <p className="mt-3 font-[500] text-sm">
                Price Range: ₹{minPrice} - ₹{maxPrice}
              </p>
              <button onClick={handlefilter} className='px-8 py-2 bg-[#394c81] text-white text-[15px] font-[700] rounded-lg cursor-pointer mt-4 hover:scale-90 transition-transform  duration-300'>Filter</button>
            </div>
            <div className='w-full h-auto  flex flex-col gap-5  mt-5'>
              <Filter  brands= {brands} name={"Filter By Brand"} filterKey="brand"/>
              <Filter  brands= {Storage} name={"Storage Size"} filterKey="storage"/>
              <Filter  brands= {Processor} name={"Processor"} filterKey="processor"/>
              <Filter  brands= {Screen} name={"Screen Size"} filterKey="screen_size"/>
              <Filter  brands= {RAM} name={"RAM"} filterKey="RAM"/>
              <Filter  brands= {storage} name={"Storage Type"} filterKey="storage"/>
              <Filter  brands= {Touch} name={"Touch Screen"} filterKey="touch_screen"/>
            </div>

          </div>
  )
}

export default Productfilter

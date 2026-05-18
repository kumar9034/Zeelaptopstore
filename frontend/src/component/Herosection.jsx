import React, { useEffect, useState } from 'react'
import { IoIosArrowForward } from "react-icons/io";
import { FiChevronDown } from "react-icons/fi";
import { useContext } from 'react';
import { usecontext } from './UseContext';
import Card from './Card';


const Herosection = () => {
   
  const images = [
    'Banner-1.jpg',
    'Banner-2.jpg',
    'Banner-3-new-1.jpg'

  ]

  const faqs = [
    {
      q: "Is it possible to find MacBooks or high-end laptops as refurbished options?",
      a: "Yes, it is possible to find high-end laptops, including MacBooks, as refurbished options.",
    },
    {
      q: "Can I get customer support or technical assistance for a refurbished laptop?",
      a: "Yes, most refurbished sellers offer customer support and limited warranty.",
    },
    {
      q: "Are there any risks associated with buying a refurbished laptop?",
      a: "Minor risks exist, but choosing a certified refurbished seller minimizes them.",
    },
    {
      q: "Are refurbished laptops a good choice for gaming?",
      a: "Yes, depending on specs and GPU availability.",
    },
    {
      q: "Can I upgrade the hardware on a refurbished laptop?",
      a: "whather you can upgrade the hardware on a refurbished laptop depends on several factors, including the laptop's design, brand, and model. RAM and storage upgrades are the most common hardware upgrade for laptops."
    },
    {
      q: "Do refurbished laptops come with a warranty?",
      a: "Yes, Here the warranty period is one month, but the terms and duration of the warranty can very depending on payment that you paid for the laptop."
    }
  ];

  const [index, setIndex] = useState(0)
  const [open, setOpen] = useState(false);
  const { alldata } =useContext(usecontext)
  const { func } = useContext(usecontext)
    useEffect(() => {
    const setinterval = setInterval(() => {
      setIndex((perv) => (perv + 1) % images.length)
    }, 3000)
  }, [])

  

  return (
    <div className='w-full h-auto bg-[#f6f6f6] md:pt-40  pt-40  bg-[#f6f6f6]'>
      <div className="md:flex md:gap-5 gap-5  w-full min-h-screen md:p-8 p-3">
        <div
          className="
  w-full md:w-1/2 h-[80vh] md:h-[85vh] lg:h-[90vh] relative rounded-xl overflow-hidden transition-all duration-700 mb-5
"

          style={{
            backgroundImage: `url(${images[index]})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          {/* Content */}
          <div className="absolute top-6 left-6 md:top-10 md:left-10 max-w-[90%] md:max-w-[70%]">
            <h1 className="text-2xl sm:text-3xl md:text-5xl text-white font-semibold leading-tight">
              Refurbished Laptops
            </h1>

            <p className="text-white mt-3 md:mt-5 font-[300] text-sm sm:text-base">
              AT YOUR DOORSTEP
            </p>

            <button className="px-4 py-2 md:px-6 md:py-3 bg-[#4eb141] text-white font-[500] rounded-lg mt-4 md:mt-6 text-sm md:text-base">
              Shop Now
            </button>
          </div>
        </div>
        <div className=' md:w-[50%] md:h-[60%]   '>
          <div className='w-[100%] h-60  mb-5 relative rounded-xl overflow-hidden'>
            <img className='w-full h-full rounded-xl hover:scale-108 transform transtion-scale duration-300 cursor-pointer' src="Touch-Laptop.jpg" alt="" />
            <div className='absolute top-15 left-10'>
              <h1 className='text-3xl text-white font-semibold'>Touch Laptops</h1>
              <button className='px-3 py-2 bg-[#4eb141] text-white font-[500] rounded-lg mt-5'>Buy Now</button>
            </div>
          </div>
          <div className='md:flex  gap-5'>
            <div className='md:w-[50%] h-51 relative rounded-xl overflow-hidden mb-5 '>
              <img className='w-full h-full object-container rounded-xl hover:scale-108 transform transtion-scale duration-300 cursor-pointer  ' src="business-laptop.jpg" alt="" />
              <div className='absolute top-10 left-5'>
                <h1 className='text-xl text-white font-semibold'>Business Laptop</h1>
                <p className='text-white mt-2 font-[300]'>Good as New</p>
                <button className='px-3 py-2 bg-white  text-[13px] font-[500] rounded-lg mt-5'>Buy Now</button>
              </div>
            </div>
            <div className='md:w-[50%] h-51 relative rounded-xl overflow-hidden '>
              <img className='h-full w-full rounded-xl hover:scale-108 transform transtion-scale duration-300 cursor-pointer ' src="OpenBox-Laptop-i.jpg" alt="" />
              <div className='absolute top-10 left-5'>
                <h1 className='text-xl text-white font-semibold'>OpenBox Laptop</h1>
                <p className='text-white mt-2 font-[300]'>Good as New</p>
                <button className='px-3 py-2 bg-white  text-[13px] font-[500] rounded-lg mt-5'>Buy Now</button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className='w-full h-auto   md:flex flex-wrap justify-center px-5 '>
        <div className='md:w-[80%] w-full h-auto bg-white'>
          <div className='md:flex p-10 h-[100%]'>
            <img className='md:w-[70%] w-70 h-[60%]' src="New-Project-2025-05-29T120850.651.webp" alt="" />
            <div>
              <h1 className='text-4xl font-[600] '>Range of Refurbished laptops</h1>
              <p className='text-[rgb(119_119_119)] mt-10'>The range of refurbished laptops also extends to various brands, including well-known manufacturers like Dell, HP, Lenovo, Asus and Apple.</p>
            </div>
          </div>
          <div className='md:flex w-[100%] md:h-[30%] gap-5  mt-5  px-5'>
            <div className='md:w-[50%] w-full h-auto bg-red-500 relative rounded-xl overflow-hidden mb-5 md:mb-0 '>
              <img className='w-full h-full rounded-xl hover:scale-108 transform transtion-scale duration-300 cursor-pointer ' src="Budget-Laptop.jpg" alt="" />
              <div className='absolute top-8 left-5'>
                <h1 className='text-xl text-white font-semibold'>Budget-Laptop</h1>
                <p className='text-white mt-1 text-[18px] font-[400]'>Starting from ₹14000</p>
                <button className='px-4 py-2 bg-white text-black font-[500] text-sm  rounded-lg mt-2'>Shop Now</button>
              </div>
            </div>
            <div className='md:w-[50%] w-full h-[100%] bg-red-500 relative rounded-xl overflow-hidden mb-5 md:mb-5'>
              <img className='w-full h-full rounded-xl hover:scale-108 transform transtion-scale duration-300 cursor-pointer ' src="silm-laptop.jpg" alt="" />
              <div className='absolute top-8 left-5'>
                <h1 className='text-md text-white font-semibold'>Slim Laptops</h1>
                <p className='text-white mt-1 text-[14px] font-[400]'>Starting from ₹18000</p>
                <button className='px-4 py-2 bg-white text-black font-[500] text-sm  rounded-lg mt-2'>Shop Now</button>
              </div>
            </div>
            <div className='md:w-[50%] w-full h-[100%] bg-red-500 relative rounded-xl overflow-hidden mb-5 md:mb-0 '>
              <img className='w-full h-full rounded-xl hover:scale-108 transform transtion-scale duration-300 cursor-pointer ' src="apple-laptop.jpg" alt="" />
              <div className='absolute top-8 left-5'>
                <h1 className='text-lg text-white font-semibold'>Apple Laptops</h1>
                <p className='text-white mt-1 text-[17px] font-[400]'>Starting from ₹24000</p>
                <button className='px-4 py-2 bg-white text-black font-[500] text-sm  rounded-lg mt-2'>Shop Now</button>
              </div>
            </div>
          </div>
        </div>
        <div className='md:flex flex-col md:w-[20%] w-full h-[100%]'>
          <div className='w-[100%] h-[100vh] '>
            <img className='w-ful h-full object-cover' src="New-Project-2025-05-29T121036.866.webp" alt="" />
          </div>
        </div>
        <div className='md:ml-[80%] h-50 bg-white px-5 py-2 text-center  '>
          <h1 className='text-[26px] font-[700] text-center'>Quality and Savings Hand in Hand</h1>
          <button className='bg-[#f6f6f6] px-4 py-2 text-sm font-[500] mt-5'>Shop Now</button>
        </div>
      </div>
      {/* listing laptop  */}
      <div className='w-full h-fit bg-[#f6f6f6]  mt-20 p-5'>

        <div className='w-full flex justify-between items-center '>
          <h1 className='md:text-2xl text-lg font-[500] '>LAPTOP UNDER ₹15000</h1>
          <a href="#">
            <div className='px-4 py-3 bg-[#e1ebff] font-[500] text-[#1c61e7] text-sm rounded-3xl flex'>More Products <IoIosArrowForward size={20} color='#1c61e7' /></div>
          </a>
        </div>

        <div className="main-container  h-auto  w-full gap-5   grid  grid-cols-1
        sm:grid-cols-2 
        lg:grid-cols-4  p-5">

          {/* CARD */}
          {alldata?.map((item, id)=>{return (<Card  key={id} id={item._id} name={item.name} price={item.new_price} image={item.image}  />)})}
        </div>
      </div>


      <div className='w-full h-[75vh]  flex pl-20 pt-20 bg-gradient-to-br from-[#f4dce9] to-[#edebff]'>
        <img className='w-[45%] h-auto -mt-10' src="New-Project-2025-05-29T121252.026.webp" alt="" />
        <div className=' flex-col flex mt-10 ml-7 '>
          <h1 className='text-5xl font-[600]'>Premium Laptops</h1>
          <h2 className='text-xl mt-5'>Starting From ₹22000</h2>
          <button className=' w-40 px-5 py-2 mt-7 text-sm bg-[#4eb141] flex justify-center items-center text-white rounded-lg'>Go Shopping <IoIosArrowForward className="mt-1 ml-1" size={18} color='white' /> </button>
        </div>
      </div>
      <div className='w-full h-auto flex justify-center items-center'>
        <div className='w-[90%] h-auto bg-white p-10 my-10 rounded-xl shadow-lg'>
          <h1 className='text-xl font-[700]'>FAQs</h1>

          <div className='mt-5 flex flex-col gap-4'>
            {faqs.map((item, i) => (
              <div
                key={i}
                className='w-full bg-gray-100 p-4 rounded-lg cursor-pointer'
                onClick={() => setOpen(open === i ? null : i)}
              >
                <div className='flex justify-between items-center'>
                  <h2
                    className={`text-lg font-medium ${open === i ? "text-green-600" : "text-gray-800"
                      }`}
                  >
                    {item.q}
                  </h2>

                  <FiChevronDown
                    className={`text-xl transition-transform duration-300 ${open === i ? "rotate-180" : "rotate-0"
                      }`}
                  />
                </div>

                {open === i && (
                  <p className="mt-3 text-gray-600">
                    {item.a}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Herosection




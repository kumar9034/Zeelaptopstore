import React, { useContext, useState } from 'react'
import { IoMdSearch } from "react-icons/io";
import { IoCallSharp } from "react-icons/io5";
import { LuUserRound } from "react-icons/lu";
import { FaHeart } from "react-icons/fa6";
import { IoIosCart } from "react-icons/io";
import Form from './Form';
import Rightslider from './Rightslider';
import MultipleSelect from './Selecte';
import { ImMenu } from "react-icons/im";
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { usecontext } from './UseContext';


const Header = () => {

  const [showForm, setshowForm] = useState(false)
  const [slider, setslider] = useState(false)
  const [ Search, setSearch ] = useState("")
  const { setsearch } = useContext(usecontext)
  const { api } = useContext(usecontext)
  const navigation = useNavigate()

  const handlebutton = () => {
    setshowForm(true)
  }
  const handleaddcart = () => {
    setslider(true)
  }

  

 

  return (
   <div className="w-full bg-white fixed top-0 z-50 shadow-sm">
    {showForm && <Form setshowForm={setshowForm} />}
    {slider && <Rightslider setslider={setslider} />}

    {/* TOP HEADER */}
    <div className="flex flex-wrap items-center justify-between px-4 py-3 lg:px-8">

      {/* LOGO */}
      <div className="w-30 h-25 sm:w-35 -mt-5">
        <img
          src="logo-2.png"
          alt="logo"
          className="w-full object-contain"
        />
      </div>

      {/* MENU ICON (Mobile) */}
      <div className="lg:hidden">
        <ImMenu size={28} color="#394c81" className="cursor-pointer" />
      </div>

      {/* SEARCH BAR */}
      <div className="w-full  mt-3 lg:mt-0 lg:w-[55%]">
        <div className="flex h-10 sm:h-15 items-center border border-gray-300 rounded-full px-2 py-1">
          <input
            value={Search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                setsearch(Search);
                navigation("/search");
                setSearch("");
              }
            }}
            type="text"
            placeholder="Search for Products"
            className="flex-1 px-4 outline-none text-md "
          />

          <button
            onClick={() => {
              navigation("/search");
              setsearch(Search);
            }}
            className="sm:w-10 w-8 h-8 sm:h-10 bg-[#394c81] rounded-full flex items-center justify-center"
          >
            <IoMdSearch size={22} color="white" />
          </button>
        </div>
      </div>

      {/* CONTACT (Desktop only) */}
      <div className="hidden lg:flex flex-col items-end">
        <p className="text-sm font-semibold">24 Support</p>
        <div className="flex items-center gap-2">
          <IoCallSharp size={18} />
          <span className="text-sm">(+91) 94471 14422</span>
        </div>
      </div>
    </div>

    {/* MENU BAR (Desktop only) */}
    <div className="hidden lg:flex items-center justify-between bg-[#394c81] text-white px-8 py-3">

      <div className="flex gap-6 text-sm font-medium">
        <a href="/" className="hover:text-[#4eb141]">Home</a>
        <MultipleSelect />
        <a href="/Refurbished Laptops" className="hover:text-[#4eb141]">Refurbished Laptops</a>
        <a href="/about us" className="hover:text-[#4eb141]">About Us</a>
        <a href="/contact" className="hover:text-[#4eb141]">Contact Us</a>
      </div>

      <div className="flex items-center gap-4">
        <button onClick={handlebutton} className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
          <LuUserRound size={20} color="#394c81" />
        </button>

        <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
          <FaHeart size={20} color="#394c81" />
        </div>

        <button onClick={handleaddcart} className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
          <IoIosCart size={20} color="#394c81" />
        </button>

        <span className="text-sm font-semibold">₹0.00</span>
      </div>
    </div>
  </div>
  )
}

export default Header

import React, { useState } from 'react'
import { FaHeart } from "react-icons/fa6";
import { IoIosCart } from "react-icons/io";
import { LuUserRound } from "react-icons/lu";
import Form from './Form';
import Rightslider from './Rightslider';

const Userdetail = () => {
  const [slider, setslider] = useState(false)
  const [showForm, setshowForm] = useState(false)

  return (
    <div className="w-full h-auto md:hidden black">
      
      {/* Bottom Mobile Bar */}
      <div className="
        w-full h-14 bg-white
        flex justify-between items-center
        px-4 gap-10
        fixed bottom-0 left-0
        border-t shadow-md
        lg:hidden
        z-50
      ">
        {/* User */}
        <div
          onClick={() => setshowForm(true)}
          className="w-10 h-10 rounded-full flex justify-center items-center bg-white cursor-pointer"
        >
          <LuUserRound size={25} color="#4eb141" />
        </div>

        {/* Wishlist */}
        <FaHeart size={26} color="#4eb141" className="cursor-pointer" />

        {/* Cart */}
        <div
          onClick={() => setslider(true)}
          className="w-10 h-10 cursor-pointer rounded-full flex justify-center items-center bg-[#4eb141]"
        >
          <IoIosCart size={20} color="white" />
        </div>
      </div>

      {/* Modals */}
      {slider && <Rightslider setslider={setslider} />}
      {showForm && <Form setshowForm={setshowForm} />}
    </div>
  )
}

export default Userdetail

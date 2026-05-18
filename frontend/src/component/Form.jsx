import React from 'react'
import { useState } from 'react'
import axios from "axios"
import { TbXboxXFilled } from "react-icons/tb";

const Form = ({ setshowForm }) => {
  const [name, setname] = useState("")
  const [email, setemail] = useState("")
  const [password, setpassword] = useState("")
  
  
  const handlebutton = async (e) => {
    e.preventDefault()
    
    if(!name || !email|| !password ) {
      alert("All fields are required")
    }
    
    const emailCheck =()=>{
      const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return regex.test(email);
    }

    if (!emailCheck(email)) {
      alert("Invalid Email");
      return;
    }
    if (!email.toLowerCase().endsWith("@gmail.com")) {
      alert("Only email allowed");
      return;
    }



    const res = await axios.post(`${import.meta.VITE_API_URL}/user/signup`, { name: name, email: email, password: password },
      {
        headers: {
          "Content-Type": "application/json",
        }
      }
    )
    setemail("")
    setname("")
    setpassword("")

    console.log(res)
    if (res.status == 200) {
      setshowForm(false)
    }
  }
  return (
    <div className=' fixed inset-0 bg-black/40 w-full h-screen  z-99  flex flex-col backdrop-blur bg-black/50 justify-center items-center gap-3 p-5 md:p-0 '>
      <div className='md:w-[50%] w-full relative h-auto p-4 bg-[#f6f6f6] rounded-xl flex flex-col justify-center items-center'>
        <span className='absolute top-5 right-5 z-50 cursor-pointer ' onClick={() => { setshowForm(false) }}><TbXboxXFilled size={28} /></span>
        <h1 className='text-2xl font-[600] mb-10' >Register</h1>
        <div className='md:w-100 w-[100%] px-2  md:h-100 flex flex-col gap-3 '>
          <h2>Name </h2>
          <input
            value={name}
            onChange={(e) => { setname(e.target.value) }}
            className='md:w-100 h-10 bg-white rounded-lg px-4 py-2 outline-none ' type="text" />
          <h2>Email</h2>
          <input
            value={email}
            onChange={(e) => { setemail(e.target.value) }}
            className='md:w-100 h-10 bg-white  rounded-lg  px-4 py-2 outline-none' type="email" />
          <h2>Password</h2>
          <input
            value={password}
            onChange={(e) => { setpassword(e.target.value) }}
            className='md:w-100 h-10 bg-white rounded-lg   px-4 py-2 outline-none' type="password" />
          <p className='text-[13px] font-[400] mt-2'>You personal data will be used to support your experience throughout this website, to manage access to your account, and for other purposes described in our privacy policy</p>
          <button
            onClick={handlebutton}
            className='px-4 py-2 bg-[#4eb141] mt-5 rounded-lg  mb-5 text-white font-[600]'>sumbit</button>

        </div>
      </div>
    </div>
  )
}

export default Form

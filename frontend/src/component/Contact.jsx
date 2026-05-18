import React from 'react'
import Header from './header'
import Footer from './footer'

const Contact = () => {
  return (
    <div>
      <Header />

      <div className="w-full min-h-screen flex  flex-wrap bg-[#f6f6f6] gap-5 mt-36 px-10 py-10">
        <div className='w-[70%] h-auto bg-white px-20 py-10 '>
          <h1 className='text-2xl font-[600] mb-10'>Get Touch </h1>
          <div className='flex gap-5 justify-center items-center flex-wrap'>
            <input type="text" placeholder='First Name' className='w-81 h-10 border-1 border-[#e0dcdc] rounded-sm bg-white text-sm outline-none px-4 py-2' />
            <input type="text" placeholder='Last Name' className='w-81 h-10 border-1 border-[#e0dcdc] rounded-sm bg-white text-sm outline-none px-4 py-2' />
            <input type="email" placeholder='Email' className='w-full h-10 border-1 border-[#e0dcdc] rounded-sm bg-white text-sm outline-none px-4 py-2' />
            <textarea type="text" placeholder='Message' className='w-full h-40 border-1 border-[#e0dcdc] rounded-sm bg-white text-sm outline-none px-4 py-2' />
            <div className='w-full '>
              <button className='px-4 py-2 bg-[#2ba844] text-white text-sm font-[600] hover:scale-110 cursor-pointer transition-scale transform duration-300'>send message</button>
            </div>
          </div>

        </div>
        <div className='w-80 h-auto flex flex-col gap-10'>
          <div className='w-80 h-[50vh] bg-white flex flex-col px-4 py-5'>
            <h1 className='text-xl font-[600] '>Contact us</h1>
            <div className='flex flex-col gap-2 mt-3'>
              <p className='font-[500]'>Address : <span className='text-sm font-[200]'>B1,B2 Basement, Palika Complex, near Bus Stand, Model Town, Rewari, Haryana 123401</span></p>
              <p className='font-[500]'>Email : <span className='text-sm font-[200]'>digitalrefurbservices@gmail.com</span></p>
              <p className='font-[500]'>Phone no : <span className='text-sm font-[200]'>+91 70127 84413</span></p>
            </div>
          </div>
          <div className='w-80 h-[26vh] bg-white flex-col flex px-5 py-5'>
            <h1 className='text-lg font-[600] '>Subscribe us</h1>
            <div className=' w-full h-full gap-5 flex px-2 py-8'>
              <img className='w-10 h-auto' src="instagram.png" alt="" />
              <img className='w-10 h-auto' src="communication.png" alt="" />
            </div>
          </div>
        </div>
        {/* Map Section */}
        <div className="w-full h-[70vh]">
          <iframe
            className="w-full h-full border-0"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2706.0783077653396!2d76.6144384741306!3d28.191261903984888!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d51bc962d7525%3A0xcb4e993c6083c76c!2sZillionSoftech%20%E2%80%93%20Python%2C%20Data%20Analytics%20%26%20IT%20Training%20Institute%20Rewari!5e1!3m2!1sen!2sin!4v1765013774063!5m2!1sen!2sin"
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>

        <Footer />
      </div>
    </div>
  );
};

export default Contact;


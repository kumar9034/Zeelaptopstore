import React from 'react'
import { IoIosArrowForward } from "react-icons/io";
import { FaLocationDot } from "react-icons/fa6";
import { IoCall } from "react-icons/io5";
import { MdEmail } from "react-icons/md";

const Footer = () => {
  return (
    <footer className="w-full bg-[#f6f6f6]">

      {/* TOP FEATURES */}
      <div className="bg-white px-4 md:px-8 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              title: "Enjoy Complimentary Shipping",
              desc: "Free shipping on all orders"
            },
            {
              title: "30 Days Replacement Warranty",
              desc: "If the product is not working or damaged"
            },
            {
              title: "Stay Covered for an Extra Year",
              desc: "Applicable on Parts and Labour involved"
            },
            {
              title: "Safe Shopping",
              desc: "Stick to well-known and trusted stores"
            }
          ].map((item, i) => (
            <div key={i} className="p-4 border rounded-md">
              <h1 className="flex justify-between items-center text-lg font-semibold">
                {item.title}
                <span className="bg-[#4eb141] w-10 h-10 rounded-full flex items-center justify-center">
                  <IoIosArrowForward color="white" />
                </span>
              </h1>
              <p className="mt-2 text-sm text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* MAIN FOOTER */}
      <div className="bg-white px-4 md:px-20 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-10">

          {/* LOGO */}
          <div>
            <img className="w-32" src="logo-3.png" alt="logo" />
            <h2 className="mt-4 text-sm">Empowering Your Digital Journey</h2>

            <h1 className="text-lg font-semibold mt-6">Subscribe us</h1>
            <div className="flex gap-4 mt-4">
              <img className="w-8" src="communication.png" alt="" />
              <img className="w-8" src="instagram.png" alt="" />
            </div>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h1 className="font-semibold text-lg mb-3">Quick Links</h1>
            <ul className="flex flex-col gap-2 text-sm">
              <li>Laptop</li>
              <li>Desktops</li>
              <li>About Us</li>
              <li>Contact</li>
              <li>Blogs</li>
            </ul>
          </div>

          {/* BRANDS */}
          <div>
            <h1 className="font-semibold text-lg mb-3">Brands</h1>
            <ul className="flex flex-col gap-2 text-sm">
              <li>Lenovo</li>
              <li>HP</li>
              <li>Macbook</li>
              <li>Dell</li>
              <li>Samsung</li>
            </ul>
          </div>

          {/* USEFUL LINKS */}
          <div>
            <h1 className="font-semibold text-lg mb-3">Useful Links</h1>
            <ul className="flex flex-col gap-2 text-sm">
              <li>Shop</li>
              <li>Terms & Condition</li>
              <li>Privacy Policy</li>
              <li>Warranty Policy</li>
              <li>Return & Refund</li>
            </ul>
          </div>

          {/* ADDRESS */}
          <div>
            <h1 className="text-lg font-semibold mb-4">Address</h1>
            <p className="flex gap-2 text-sm items-start">
              <FaLocationDot className="mt-1" />
              Ground floor, Chammany Towers, Kaloor, Kochi
            </p>
            <p className="flex gap-2 text-sm mt-2 items-center">
              <IoCall /> (+91) 9447114422
            </p>
            <p className="flex gap-2 text-sm mt-2 items-center">
              <MdEmail /> digitalrefurbservices@gmail.com
            </p>
          </div>

        </div>
      </div>

      {/* BOTTOM */}
      <div className="bg-white border-t px-4 md:px-10 py-4 flex flex-col md:flex-row gap-4 justify-between items-center text-sm">
        <p>Copyright © 2023 Digital refurb. All rights reserved</p>
        <img className="w-40" src="payment-methods.jpg" alt="" />
      </div>

    </footer>
  )
}

export default Footer

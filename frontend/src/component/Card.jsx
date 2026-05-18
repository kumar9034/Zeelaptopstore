import axios from 'axios'
import React from 'react'
import { Link } from 'react-router-dom'

const Card = ({id, name, price, image}) => {
  
   
//    console.log(id)
    return (
        <div>
            <div   className=" md:w-[100%] w-[90%] h-auto bg-white p-5 rounded-xl flex flex-col justify-center items-center">
                <Link to={`/product/${id}`}>
                    <div  className="w-[100%] h-auto rounded-md">
                        <img className="w-full h-full object-container rounded-md" src={image} alt="" />
                    </div>

                    <div className="w-full  flex flex-col gap-1 mt-2 ">
                        <h1 className="font-semibold text-sm line-clamp-2">{name}</h1>
                        <h2 className="text-sm   text-[#a5a5a5]">Budget Laptops, Refurbished Laptops</h2>
                        <h3 className="text-xl font-bold mt-1">₹ {price}</h3>
                        <p className="text-yellow-300">⭐ ⭐ ⭐ ⭐ ⭐</p>
                        <p className=" font-[500] text-[#4eb141]">In stock</p>
                    </div>

                    <button  className="px-15 py-2 bg-[#4eb141] font-[600] text-white text-sm ml-5 rounded-xl mt-4">
                        Buy Now
                    </button>
                </Link>
            </div>
        </div>
    )
}

export default Card


import React from 'react'
import { TbXboxXFilled } from "react-icons/tb";
import { motion } from "framer-motion"
const Rightslider = ({ setslider }) => {
    return (
        <div className=' fixed inset-0 w-full h-screen backdrop-blur bg-black/50 absolute z-99'>
            <motion.div
                initial={{ x: "100%" }}
                animate={{ x: "0%" }}
                transition={{ duration: 0.5 }}
                className='md:w-[25%] w-80 absolute h-screen bg-white right-0 px-5 py-3'
            >
                <div className='flex justify-between'>
                    <h1 className='text-2xl font-[700]'>Shopping cart</h1>
                    <TbXboxXFilled
                        onClick={() => setslider(false)}
                        className='cursor-pointer'
                        size={30}
                    />
                </div>

                <div className='w-full border border-[#e4e4e4] mt-4'></div>

                <div className='w-full h-full flex flex-col justify-center items-center gap-5'>
                    <p className='text-xl font-[600]'>No products in the cart.</p>
                    <button className='px-4 py-2 text-sm font-[500] rounded-lg text-white bg-green-600'>
                        Return To Shop
                    </button>
                </div>
            </motion.div>
        </div>


    )
}

export default Rightslider

import React from 'react'
import Header from "./Header"
import { useState } from 'react'
import axios from 'axios'
const Addmin = () => {
    const [product, setproduct] = useState(1)
    const [name, setname] = useState("")
    const [price, setprice] = useState("")
    const [oldprice, setoldprice] = useState("")
    const [processor, setprocessor] = useState("")
    const [storage, setstorage] = useState("")
    const [graphics, setgraphics] = useState("")
    const [screensize, setscreensize] = useState("")
    const [touchscreen, settouchscreen] = useState("")
    const [battery, setbattery] = useState("")
    const [ram, setram] = useState("")
    const [brand, setbrand] = useState("")
    const [image, setimage] = useState(null)


    const handleSubmit = async (e) => {
        e.preventDefault();

        const fromData = new FormData()
        fromData.append("image", image)
        fromData.append("name", name)
        fromData.append("old_price", oldprice)
        fromData.append("new_price", price)
        fromData.append("processor", processor)
        fromData.append("storage", storage)
        fromData.append("graphics", graphics)
        fromData.append("screen_size", screensize)
        fromData.append("touch_screen", touchscreen)
        fromData.append("battery", battery)
        fromData.append("RAM", ram)
        fromData.append("brand", brand)
        try {
            const res = await axios.post(`${import.meta.env.VITE_API_URL}/addmin/productdetail`,
                fromData, {
                headers: {
                    "content-type": "multipart/form-data"
                },
            })
            console.log(res)
            if (res.status === 200) {
                alert("Product added successfully")
                setname("")
                setoldprice("")
                setprice("")
                setprocessor("")
                setstorage("")
                setgraphics("")
                setscreensize("")
                settouchscreen("")
                setbattery("")
                setram("")
                setimage(null)
            }
        } catch (err) {
            console.log(err)
        }
    }
    return (
        <div>
            <Header />
            <div className='flex'>
                <div className='w-70 h-screen pt-36 border-r-1 '>
                    <div onClick={() => setproduct(1)} className='text-center hover:bg-[#e6effd] mt-10 p-4 cursor-pointer'>
                        <h1 className='text-md font-semibold text-black '>Add Product Details</h1>
                    </div>
                    <div onClick={() => setproduct(2)} className='text-center hover:bg-[#e6effd] cursor-pointer p-4'>
                        <h1 className='text-md font-semibold text-black '>Order Details</h1>
                    </div>
                    <div onClick={() => setproduct(3)} className='text-center hover:bg-[#e6effd] cursor-pointer p-4'>
                        <h1 className='text-md font-semibold text-black '>All Product Details</h1>
                    </div>
                </div>
                <div className='w-full h-screen pt-36  overflow-y-auto scrollbar-hide '>
                    {product === 1 && <div className='w-full h-full  py-10 px-10'>
                        <h1 className='text-2xl font-semibold '>Add Product Details</h1>
                        <form className='mt-10 grid grid-cols-3 gap-4 '>
                            <select
                                value={brand}
                                onChange={(e) => setbrand(e.target.value)}
                                className="p-3 border rounded-md w-70 outline-none"
                            >
                                <option value="">Select Brand</option>
                                <option value="HP">HP</option>
                                <option value="Dell">Dell</option>
                                <option value="Lenovo">Lenovo</option>
                                <option value="Mac book">Mac book</option>
                                <option value="Asus">Asus</option>
                                <option value="Samsung">Samsung</option>
                            </select>
                            <input
                                value={name}
                                onChange={(e) => { setname(e.target.value) }}
                                type="text" placeholder='Product Name' className='p-3 border-1 rounded-md w-70 outline-none placeholder-black' />
                            <input
                                value={oldprice}
                                onChange={(e) => { setoldprice(e.target.value) }}
                                type="text" placeholder='Old Price' className='p-3 border-1  rounded-md w-70 outline-none placeholder-black' />
                            <input
                                value={price}
                                onChange={(e) => { setprice(e.target.value) }}
                                type="text" placeholder='New Price' className='p-3 border-1  rounded-md w-70 outline-none placeholder-black' />
                            <select
                                value={processor}
                                onChange={(e) => { setprocessor(e.target.value) }}
                                className="p-3 border rounded-md w-70 outline-none"
                            >
                                <option value="">Select Processor</option>
                                <option value="Intel Core i3">Intel Core i3</option>
                                <option value="Intel Core i5">Intel Core i5</option>
                                <option value="Intel Core i7">Intel Core i7</option>
                                <option value="AMD Ryzen 3">AMD Ryzen 3</option>
                                <option value="AMD Ryzen 5">AMD Ryzen 5</option>
                                <option value="AMD Ryzen 7">AMD Ryzen 7</option>
                            </select>
                            <select
                                value={storage}
                                onChange={(e) => setstorage(e.target.value)}
                                className="p-3 border rounded-md w-70 outline-none"
                            >
                                <option value="">Select Storage</option>
                                <option value="128GB">128GB</option>
                                <option value="256GB">256GB</option>
                                <option value="512GB">512GB</option>
                                <option value="1TB">1TB</option>
                            </select>
                            <select
                                value={graphics}
                                onChange={(e) => { setgraphics(e.target.value) }}
                                className="p-3 border rounded-md w-70 outline-none"
                            >
                                <option value="">Select Graphics</option>
                                <option value="Integrated">Integrated</option>
                                <option value="Dedicated">Dedicated</option>
                            </select>
                            <select
                                value={ram}
                                onChange={(e) => { setram(e.target.value) }}
                                className="p-3 border rounded-md w-70 outline-none"
                            >
                                <option value="">Select RAM</option>
                                <option value="8GB">8GB</option>
                                <option value="16GB">16GB</option>
                                <option value="32GB">32GB</option>
                            </select>
                            <select
                                value={touchscreen}
                                onChange={(e) => { settouchscreen(e.target.value) }}
                                className="p-3 border rounded-md w-70 outline-none"
                            >
                                <option value="">Select Touch Screen</option>
                                <option value="Yes">Yes</option>
                                <option value="No">No</option>
                            </select>
                            <input
                                value={battery}
                                onChange={(e) => { setbattery(e.target.value) }}
                                type="text" placeholder='Battery' className='h-13 mt-10 p-3 border-1 rounded-md w-70 outline-none placeholder-black' />
                            <input
                                value={screensize}
                                onChange={(e) => { setscreensize(e.target.value) }}
                                type="text" placeholder='Screen Size' className=' h-13 p-3 mt-10  border-1 rounded-md w-70 outline-none placeholder-black' />
                            <div className=' flex flex-col gap-2'>
                                <p>Image upload</p>
                                <input
                                    onChange={(e) => setimage(e.target.files[0])}
                                    type="file" className='  p-3 border-1 rounded-md w-70 h-20' />
                            </div>

                        </form>
                        <button onClick={handleSubmit} type='submit' className='w-1/4 bg-blue-600 text-white p-3 rounded-md mt-5 mb-10'>Add Product</button>



                    </div>}
                    {product === 2 && <h1 className='text-3xl font-bold text-center '>Order Details Component</h1>}
                    {product === 3 && <h1 className='text-3xl font-bold text-center '>All Product Details Component</h1>}
                </div>
            </div>
        </div>
    )
}

export default Addmin

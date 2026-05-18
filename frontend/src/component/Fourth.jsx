import React, { useContext, useState } from 'react'
import Footer from './footer'
import Header from './Header'
import { IoIosAdd } from "react-icons/io";
import { RiSubtractLine } from "react-icons/ri";
import Card from './Card'
import { useEffect } from 'react'
import axios from 'axios';
import { useParams } from 'react-router-dom';
import { usecontext } from './UseContext';


const Fourth = () => {

    const [open, setopen] = useState(false)
    const [count, setCount] = useState(0)
    const { id } = useParams()
    const [detail, setDetail] = useState({})
    const { alldata} = useContext(usecontext)
    const productDetail = [
        {
            h: "Grapics",
            p: "Apple M3 Pro chip: 12-core CPU with 6 performance cores and 6 efficiency cores, 18-core GPU, Hardware-accelerated ray tracing, 16-core Neural Engine, 150GB/s memory bandwidth, Media Engine, Hardware-accelerated H.264, HEVC, ProRes and ProRes RAW, Video decode engine, Video encode engine, ProRes encode and decode engine, AV1 decode"
        },
        {
            h: "Display",
            p: "Liquid Retina XDR display: 16.2-inch (diagonal) Liquid Retina XDR display;1 3456x2234 native resolution at 254 pixels per inch. XDR (Extreme Dynamic Range): 1,000,000:1 contrast ratio, XDR brightness: 1,000 nits sustained full-screen, 1,600 nits peak2 (HDR content only), SDR brightness: 500 nits. Colour: 1 billion colours, Wide colour (P3), True Tone technology, Refresh rates: ProMotion technology for adaptive refresh rates up to 120Hz, Fixed refresh rates: 47.95Hz, 48.00Hz, 50.00Hz, 59.94Hz, 60.00Hz."
        },
        {
            h: "Audio",
            p: 'High-fidelity six-speaker sound system with force-cancelling woofers, Wide stereo sound, Support for Spatial Audio when playing music or video with Dolby Atmos on built-in speakers, Spatial Audio with dynamic head tracking when using AirPods (3rd generation), AirPods Pro and AirPods Max, Studio-quality three-mic array with high signal-to-noise ratio and directional beamforming, 3.5mm headphone jack with advanced support for high-impedance headphones, HDMI port supports multi-channel audio output.'
        },
        {
            h: "Dimensions",
            p: "Height: 1.68 cm (0.66 inches), Width: 35.57 cm (14.01 inches), Depth: 24.81 cm (9.77 inches), Weight (M3 Pro): 2.14 kg (4.7 pounds)."
        },
        {
            h: "Ports",
            p: "SDXC card slot, HDMI port, 3.5mm headphone jack, MagSafe 3 port, Three Thunderbolt 4 (USB‑C) ports with support for: Charging, DisplayPort, Thunderbolt 4 (up to 40Gb/s), USB 4 (up to 40Gb/s)"
        }
    ]


    useEffect(()=>{
        
    })
    const fetchdata = async()=>{
        if(!id){
            return console.log("No ID found")
        }
        const res = await axios.get(`${import.meta.env.VITE_API_URL}/addmin/product/${id}`)
        console.log(res.data)
        if(res.status === 200){
            setDetail(res.data)
        }
    }
    useEffect(()=>{
        window.scrollTo(0, 0)
        fetchdata()
    },[id])
    
   const whatsapp = () => {
    const productname = detail.name;
    const productimage = detail.image;
    const productprice = detail.new_price;
    const phoneNumber = "918901164933"; // country code ke sath

    const message =
        `Hello, I am interested in this product.\n\n` +
        `Product: ${productname}\n` +
        `Price: ₹${productprice}\n\n` +
        `Image: ${productimage}`;

    window.open(
        `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`,
        "_blank"
    );
};

    return (
        <div className='w-full h-auto'>
            <Header />
            <div className='w-full h-auto bg-[#f6f6f6] mt-36 flex justify-between px-10 py-10 '>
                <div className='w-[50%] h-auto flex flex-col gap-5'>
                    <div className='w-[95%] h-100 bg-red-500 rounded-md' >
                        <img className='w-full h-full object-cover' src={detail.image} alt="" />
                    </div>
                    <div className='w-30 h-35 bg-red-400'>
                        <img className='w-full h-full object-cover' src={detail.image} alt="" />
                    </div>
                </div>
                <div className='w-[50%] h-auto overflow-y-scroll overflow-clip flex-col flex gap-5'>
                    <h1 className='text-2xl font-[600]'>{detail.name}</h1>
                    <p className='text-xl font-[600]'>₹ {detail.new_price}.00</p>
                    <p className='font-[600] flex flex-col gap-2'>Quantity</p>
                        <div className="w-35 h-[3rem] border-1 flex justify-center items-center gap-4">
                            <RiSubtractLine
                                size={18}
                                className="cursor-pointer"
                                onClick={() => count > 0 && setCount(count - 1)}
                            />

                            <span className="text-sm font-[600]">
                                {count}
                            </span>

                            <IoIosAdd
                                size={22}
                                className="cursor-pointer"
                                onClick={() => count < 100 && setCount(count + 1)}
                            />
                        </div>
                    <button className='px-5 py-3 text-lg hover:bg-[#2ba844] hover:text-white border-1 font-[600] cursor-pointer rounded-lg '>Add to cart</button>
                        <button onClick={whatsapp} className=' w-full px-5 py-3 text-lg bg-[#2ba844] text-white font-[600] cursor-pointer rounded-lg'>Chat on WhatsApp</button>
                    

                    <div className='w-full h-[100vh]'>
                        <p className='font-[200]'><span className='font-[600]'>Note:</span> Delivery may be delayed by 24–36 hours due to climate or transport hub issues in some pin-codes.</p>
                        <div className='w-full border-1 mt-15 '></div>
                        <h1 className='text-2xl font-[600] mt-10'>Specifications</h1>
                        <div className='grid grid-rows-2 grid-cols-4 gap-[5%]'>
                            <div className='w-35 h-[25vh] bg-white font-[200] flex flex-col px-5 py-5 text-center gap-2 mt-5 '>
                                <h2 className='font-[600] text-md'>Processor</h2>
                                <p className='text-sm'>{detail.processor}</p>
                            </div>
                            <div className='w-35 h-[25vh]  bg-white font-[200] flex flex-col px-5 py-5 text-center gap-2 mt-5 '>
                                <h2 className='font-[600] text-md'>Screen Size</h2>
                                <p className='text-sm'>{detail.screen_size}</p>
                            </div>
                            <div className='w-35 h-[25vh]  bg-white font-[200] flex flex-col px-5 py-5 text-center gap-2 mt-5 '>
                                <h2 className='font-[600] text-md'>Storage</h2>
                                <p className='text-sm'>{detail.storage}</p>
                            </div>
                            <div className='w-35 h-[25vh]  bg-white font-[200] flex flex-col px-5 py-5 text-center gap-2 mt-5 '>
                                <h2 className='font-[600] text-md'>RAM</h2>
                                <p className='text-sm'>{detail.RAM}</p>
                            </div>
                            <div className='w-[100vw] h-auto flex gap-4'>
                                <div className='w-[23%] h-[20vh] bg-white font-[200] flex flex-col px-5 py-5 text-center gap-2 mt-5 '>
                                    <h2 className='font-[600] text-md'>Warranty</h2>
                                    <p className='text-sm'>Warranty by {detail.brand}</p>
                                </div>

                                <div className='w-[22%] h-[20vh] bg-white font-[200] flex flex-col px-5 py-5 text-center gap-2 mt-5 '>
                                    <h2 className='font-[600] text-md'>Graphics</h2>
                                    <p className='text-sm'>{detail.graphics}</p>
                                </div>
                            </div>
                        </div>
                        <div className='w-full border-1 mt-15 '></div>
                        <div className='w-full h-auto flex flex-col gap-4 mt-10'>
                            <h1 className='text-2xl font-[600]'>Product Detail</h1>
                            {productDetail.map((items, i) => (<div key={i} className='w-full bg-white p-4 rounded-lg cursor-pointer'
                                onClick={() => setopen(open === i ? null : i)}>
                                <div className='flex justify-between items-center'>
                                    <h2
                                        className={`text-lg font-medium ${open === i ? "text-green-600" : "text-gray-800"
                                            }`}
                                    >
                                        {items.h}
                                    </h2>
                                    {open === i ? <RiSubtractLine size={18} /> : <IoIosAdd size={22} color='black' />}
                                </div>
                                {open === i && (
                                    <p className="mt-3 font-[200] text-gray-600">
                                        {items.p}
                                    </p>
                                )}

                            </div>))}
                        </div>
                    </div>
                </div>
            </div>
            <div className='w-full h-auto bg-[#f6f6f6] px-10 py-10 flex gap-10 overflow-x-scroll grid grid-cols-4 '>
                {alldata?.map((item)=>{return (<Card name={item.name} id={item._id} image={item.image} price={item.new_price} />)})}

            </div>
            <Footer />
        </div>
    )
}

export default Fourth

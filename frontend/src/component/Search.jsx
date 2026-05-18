import React, { useContext, useEffect, useState } from 'react'
import Header from './Header'
import Productfilter from './Productfilter'
import Footer from './footer'
import { usecontext } from './UseContext'
import axios from 'axios'
import Card from './Card'

const Search = () => {
    const { search } = useContext(usecontext)
    const [product, setData] = useState([])
    useEffect(() => {
        const APIcall = async () => {
            setData([])
            const res = await axios.get(`${import.meta.env.VITE_API_URL}/addmin/search?q=${search}`)
            console.log(res)
            if (res.status === 200) {
                  setData(res.data.products || res.data)
                console.log(product)
            }
        }
        APIcall()
    }, [search])


    return (
        <div>
            <Header />
            <div className='w-full h-auto flex flex-col mt-10 pb-10 gap-5 px-10 py-10 pt-36 bg-[#f6f6f6]'>
                <h1 className='text-xl font-[600] text-[#7b7b7b] '>Home / Shop / <span className='text-black'>Search results for “{search}” </span> </h1>
                <div className='flex gap-10'>
                    <Productfilter />
                    <div className=' w-full h-auto grid grid-cols-3  gap-4'>
                        {Array.isArray(product) && product.map((item) => (
                            <Card
                                key={item._id}
                                id={item._id}
                                name={item.name}
                                image={item.image}
                                price={item.new_price}
                            />
                        ))}
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    )
}

export default Search

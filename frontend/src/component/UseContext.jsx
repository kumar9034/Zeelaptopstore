import axios from "axios"
import { useState } from "react"
import { useEffect } from "react"
import { createContext } from "react"
import { useNavigate } from "react-router-dom"

export const usecontext = createContext()

export const UserProvider = ({ children }) => {

    const [alldata, setdata] = useState([])
    const [search, setsearch] = useState([])
    const [ product , setproduct ] = useState([])
    const [ select, setselected ] = useState([])
    const [items, setProduct] = useState([]);


    useEffect(() => {
        const fetch = async () => {
            const res = await axios.get(`${import.meta.env.VITE_API_URL}/addmin/allproduct`)
            setdata(res.data)
        }
        fetch()
    }, [])

    return (
        <usecontext.Provider value={{ alldata, setdata, setsearch, search, product, setproduct, items, setProduct, select, setselected }}>
            {children}
        </usecontext.Provider>
    )
}
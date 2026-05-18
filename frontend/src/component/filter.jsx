import React, { useState } from 'react'
import { useContext } from 'react';
import { useEffect } from 'react';
import { MdKeyboardArrowDown } from "react-icons/md";
import { usecontext } from './UseContext';

const Filter = ({ brands, name, filterKey }) => {
  const [open, setopen] = useState(false)
  const [selectedValue, setSelectedValue] = useState("")
  const { setselected } = useContext(usecontext)
  const { alldata, setProduct } = useContext(usecontext);

  useEffect(() => {
    setselected(selectedValue)
  }, [setselected, selectedValue])

  useEffect(() => {
    if (!alldata || alldata.length === 0) return;

    if (selectedValue) {
      const filtered = alldata.filter(
        item => item[filterKey]?.toLowerCase() === selectedValue.toLowerCase()
      );
      setProduct(filtered);
    } else {
      setProduct(alldata);
    }
  }, [selectedValue, alldata, setProduct, filterKey])

  return (

    <div>

      <div className="flex  flex-col h-auto   gap-2 cursor-pointer  px-3 py-2 rounded-md bg-white"
        onClick={() => setopen(!open)}
      >
        <span className='text-md font-[600] flex justify-between'>{name}<span><MdKeyboardArrowDown /></span></span>
        {
          open && (
            <div className="  mt-1 w-fit  bg-white  rounded-md">
              {brands.map((item) => (
                <div
                  key={item}
                  className="px-3 py-2 hover:bg-gray-100 cursor-pointer"
                  onClick={() => {
                    setSelectedValue(item);
                    setopen(false);
                  }}
                >
                  {item}
                </div>
                
              ))
              }
            </div>
          )
         
        }
      </div>
    </div>
  )
}

export default Filter

import React, { useContext, useEffect, useState } from 'react'
import { usecontext } from './UseContext';

const Selecte = () => {
    const [brand , setbrand ] = useState("")
    const { alldata, setProduct } = useContext(usecontext);

    useEffect(() => {
        if (!alldata || alldata.length === 0) return;
    
        if (brand) {
          const filtered = alldata.filter(
            item => item.brand?.toLowerCase() === brand.toLowerCase()
          );
          
          setProduct(filtered);
        } else {
          setProduct(alldata);
        }
      }, [ alldata, brand])

  return (
    <div>
      <select className='outline-none cursor-pointer '
        value={brand}
        onChange={(e)=>{setbrand(e.target.value)}}>
        <option className='text-white '  value="">Brand</option>
          <option className='text-black ' value="Mac book">Mac Book</option>
          <option className='text-black ' value="samsung">Samsung</option>
          <option className='text-black ' value="HP">HP</option>
          <option className='text-black ' value="Microsoft">Microsoft</option>
          <option className='text-black ' value="DELL">DELL</option>
          <option className='text-black ' value="Asus">Asus</option>
          <option className='text-black ' value="Lenovo">Lenovo</option>
      </select>
    </div>
  )
}

export default Selecte

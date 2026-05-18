import React, { useContext, useState } from 'react'
import Header from './Header'
import Footer from './footer'
import Card from './Card';
import { usecontext } from './UseContext';
import Productfilter from './Productfilter';
import { useEffect } from 'react';

const SecondPage = () => {

  const { product , items } = useContext(usecontext);
  

  console.log(items)





  return (
    <div className="bg-[#f6f6f6]">
      <Header />
      {/* MAIN CONTAINER */}
      <div className="mt-40 px-4 sm:px-6 md:px-10 lg:px-20">

        {/* BREADCRUMB */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 py-6">
          <h1 className="text-sm font-semibold">
            <span className="font-normal">Home / </span>
            Refurbished Laptops
          </h1>
          <p className="text-sm text-gray-600">
            Showing 1–12 of 114 results
          </p>
        </div>

        {/* CATEGORY SECTION */}
        <div className="bg-white rounded-lg p-4 sm:p-6 flex flex-col sm:flex-row  gap-6">
          <div className="flex flex-col items-center">
            <img
              src="public/msi-stealth-15m-1.jpg"
              alt=""
              className="w-32 h-32 object-contain"
            />
            <h2 className="mt-2 text-sm font-medium">
              Refurbished Laptops
            </h2>
          </div>

          <div className="flex flex-col items-center">
            <img
              src="public/aoc-u32u1-1.jpg"
              alt=""
              className="w-32 h-32 object-contain"
            />
            <h2 className="mt-2 text-sm font-medium">
              Refurbished Desktops
            </h2>
          </div>
        </div>

        {/* FILTER + PRODUCTS */}
        <div className="mt-8 flex lg:flex-row gap-6 pb-10">

          {/* FILTER */}
          <div className="w-full hidden lg:flex lg:w-[25%]">
            <Productfilter />
          </div>

          {/* PRODUCT GRID */}
          <div className="w-full md:px-0 p-8 h-auto grid gap-4
            grid-cols-1
            sm:grid-cols-2
            md:grid-cols-3
            lg:grid-cols-3">

            {(product.length > 0 ? product : items  )?.map((item) => (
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
  );
};

export default SecondPage;

